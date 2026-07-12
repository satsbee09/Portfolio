import { defineConfig, type Plugin, type ViteDevServer } from "vite";
import react from "@vitejs/plugin-react";
import { existsSync } from "node:fs";
import path from "path";
import { fileURLToPath, pathToFileURL, URL } from "node:url";

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

async function loadOptionalExport<T>(modulePath: string, exportName?: string): Promise<T | null> {
	const candidates = [
		modulePath,
		`${modulePath}.ts`,
		`${modulePath}.js`,
		`${modulePath}/index.ts`,
		`${modulePath}/index.js`,
	];

	const resolvedCandidate = candidates.find((candidate) => existsSync(path.resolve(projectRoot, candidate)));
	if (!resolvedCandidate) {
		return null;
	}

	try {
		const resolvedFile = path.resolve(projectRoot, resolvedCandidate);
		const loadedModule = await import(pathToFileURL(resolvedFile).href);
		if (exportName && loadedModule[exportName] !== undefined) {
			return loadedModule[exportName] as T;
		}
		return (loadedModule.default ?? loadedModule) as T;
	} catch {
		return null;
	}
}

function extractHostname(value: string): string {
	try {
		if (value.includes("://")) {
			return new URL(value).hostname;
		}
		return value;
	} catch {
		return value;
	}
}

function apiDevPlugin(): Plugin {
	return {
		name: "api-dev",
		apply: "serve",
		configureServer(server: ViteDevServer) {
			server.middlewares.use(async (req, res, next) => {
				if (!req.url?.startsWith("/api")) return next();
				try {
					const mod = await server.ssrLoadModule("/src/server/entry.ts");
					const handler = mod.default;
					handler(req, res, next);
				} catch (err) {
					if (err instanceof Error) server.ssrFixStacktrace(err);
					next(err);
				}
			});
		},
	};
}

const allowedHosts: string[] = [];
const corsOrigins: string[] = [];

if (process.env.FRONTEND_DOMAIN) {
	const frontendHost = extractHostname(process.env.FRONTEND_DOMAIN);
	allowedHosts.push(frontendHost);
	corsOrigins.push(`http://${frontendHost}`, `https://${frontendHost}`);
}
if (process.env.ALLOWED_ORIGINS) {
	const origins = process.env.ALLOWED_ORIGINS.split(",");
	allowedHosts.push(...origins.map(extractHostname));
	corsOrigins.push(...origins);
}
if (process.env.VITE_PARENT_ORIGIN) {
	allowedHosts.push(extractHostname(process.env.VITE_PARENT_ORIGIN));
	corsOrigins.push(process.env.VITE_PARENT_ORIGIN);
}
if (allowedHosts.length === 0) {
	allowedHosts.push("*");
}
if (corsOrigins.length === 0) {
	corsOrigins.push("*");
}

export default defineConfig(async ({ mode, isSsrBuild }) => {
	const sourceMapperPlugin = await loadOptionalExport<unknown>("./source-mapper/src/index");
	const devToolsPluginFactory = await loadOptionalExport<() => Plugin>(
		"./dev-tools/src/vite-plugin",
		"devToolsPlugin",
	);
	const fullStoryPluginFactory = await loadOptionalExport<() => Plugin>(
		"./fullstory-plugin",
		"fullStoryPlugin",
	);
	const errorInterceptorPluginFactory = await loadOptionalExport<() => Plugin>(
		"./dev-tools/src/vite-error-interceptor",
		"errorInterceptorPlugin",
	);
	const mediaVersionsPluginFactory = await loadOptionalExport<() => Plugin>(
		"./dev-tools/src/vite-media-versions-plugin",
		"mediaVersionsPlugin",
	);
	const formatOverridesPluginFactory = await loadOptionalExport<(rootDir: string) => Plugin>(
		"./format-overrides-plugin",
		"formatOverridesPlugin",
	);
	const contentPluginFactory = await loadOptionalExport<() => Plugin>(
		"./content-plugin/src/index",
		"contentPlugin",
	);

	const plugins: Plugin[] = [
		react({
			babel: {
				plugins: sourceMapperPlugin ? [sourceMapperPlugin as never] : [],
			},
		}),
		apiDevPlugin(),
		...(formatOverridesPluginFactory ? [formatOverridesPluginFactory(projectRoot)] : []),
		...(contentPluginFactory ? [contentPluginFactory()] : []),
		...(mode === "development"
			? [
					...(devToolsPluginFactory ? [devToolsPluginFactory() as Plugin] : []),
					...(fullStoryPluginFactory ? [fullStoryPluginFactory()] : []),
					...(errorInterceptorPluginFactory ? [errorInterceptorPluginFactory()] : []),
					...(mediaVersionsPluginFactory ? [mediaVersionsPluginFactory() as Plugin] : []),
				]
			: []),
	];

	return {
		envPrefix: ["VITE_", "SITE_"],
		plugins,
		resolve: {
			dedupe: ["react", "react-dom", "react-router-dom"],
			alias: {
				nothing: "/src/fallbacks/missingModule.ts",
				"@/api": path.resolve(projectRoot, "./src/server/api"),
				"@": path.resolve(projectRoot, "./src"),
			},
		},
		optimizeDeps: {
			include: ["react", "react-dom", "react-router-dom", "motion/react"],
		},
		ssr: {
			noExternal: isSsrBuild ? true : undefined,
		},
		server: {
			host: process.env.HOST || "0.0.0.0",
			port: parseInt(process.env.PORT || "5173"),
			strictPort: !!process.env.PORT,
			allowedHosts,
			cors: {
				origin: corsOrigins,
				credentials: true,
				methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
				allowedHeaders: ["Content-Type", "Authorization", "Accept", "User-Agent"],
			},
			hmr: {
				overlay: false,
			},
			watch: {
				ignored: ["**/dist/**"],
			},
			// Pre-transform the entry chain on dev-server start so the FIRST iframe
			// request doesn't pay the full cold on-demand transpile cost. Paired with
			// the container's pre-start `vite optimize` (container-scripts/preview/
			// nomad_setup.sh), this shrinks the mount→IFRAME_READY window that the
			// builder's recovery logic waits on.
			warmup: {
				clientFiles: ["./src/main.tsx", "./src/App.tsx"],
			},
		},
		preview: {
			host: process.env.HOST || "0.0.0.0",
			port: parseInt(process.env.PORT || "5173"),
			strictPort: !!process.env.PORT,
			allowedHosts,
			cors: {
				origin: corsOrigins,
				credentials: true,
				methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
				allowedHeaders: ["Content-Type", "Authorization", "Accept", "User-Agent"],
			},
		},
		build: isSsrBuild
			? {
					outDir: "dist",
					emptyOutDir: false,
					copyPublicDir: false,
					ssr: "src/server/entry.ts",
					rollupOptions: {
						output: {
							format: "es",
							entryFileNames: "server.bundle.mjs",
							chunkFileNames: "bin/[name]-[hash].js",
							banner: "import { createRequire } from 'module';\nconst require = createRequire(import.meta.url);",
						},
					},
				}
			: {
					outDir: "dist/client",
					emptyOutDir: true,
					copyPublicDir: true,
					rollupOptions: {
						output: {
							manualChunks: {
								"react-vendor": ["react", "react-dom"],
								"radix-ui": [
									"@radix-ui/react-accordion",
									"@radix-ui/react-alert-dialog",
									"@radix-ui/react-aspect-ratio",
									"@radix-ui/react-avatar",
									"@radix-ui/react-checkbox",
									"@radix-ui/react-collapsible",
									"@radix-ui/react-context-menu",
									"@radix-ui/react-dialog",
									"@radix-ui/react-dropdown-menu",
									"@radix-ui/react-hover-card",
									"@radix-ui/react-label",
									"@radix-ui/react-menubar",
									"@radix-ui/react-navigation-menu",
									"@radix-ui/react-popover",
									"@radix-ui/react-progress",
									"@radix-ui/react-scroll-area",
									"@radix-ui/react-select",
									"@radix-ui/react-separator",
									"@radix-ui/react-slider",
									"@radix-ui/react-slot",
									"@radix-ui/react-switch",
									"@radix-ui/react-tabs",
									"@radix-ui/react-toast",
									"@radix-ui/react-toggle",
									"@radix-ui/react-toggle-group",
									"@radix-ui/react-tooltip",
								],
								query: ["@tanstack/react-query"],
							},
						},
					},
				},
		};
	});
