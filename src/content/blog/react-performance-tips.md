---
title: '5 React Performance Tricks Every Dev Should Know'
excerpt: 'Stop your React app from re-rendering itself into oblivion. Here are five practical techniques I use to keep UIs fast and snappy.'
author: 'Satyam Singh'
publishedAt: '2026-06-10T10:00:00Z'
category: 'React'
tags: ['react', 'performance', 'javascript', 'frontend']
featuredImage: '/airo-assets/images/blog/react-performance'
seoTitle: 'React Performance Tips: 5 Tricks for Faster UIs'
seoDescription: 'Learn five practical React performance optimizations — memo, useMemo, useCallback, lazy loading, and virtualization — with real code examples.'
published: true
---

# 5 React Performance Tricks Every Dev Should Know

React is fast by default. But as your app grows, unnecessary re-renders start piling up and your UI begins to feel sluggish. I've hit this wall on multiple projects, and these five techniques have consistently saved me.

## 1. React.memo — Stop Unnecessary Re-renders

By default, a React component re-renders every time its parent re-renders — even if its own props haven't changed. `React.memo` wraps a component and skips re-rendering if props are the same.

```jsx
const UserCard = React.memo(({ name, avatar }) => {
  return (
    <div className="card">
      <img src={avatar} alt={name} />
      <p>{name}</p>
    </div>
  );
});
```

**When to use it:** Components that receive the same props frequently and are expensive to render — like list items, cards, or table rows.

**When NOT to use it:** Components that almost always receive new props. The comparison overhead isn't worth it.

## 2. useMemo — Cache Expensive Calculations

If you're computing something expensive on every render (filtering a large array, sorting data, running a complex formula), `useMemo` caches the result and only recomputes when dependencies change.

```jsx
const filteredProjects = useMemo(() => {
  return projects.filter(p => p.category === activeCategory);
}, [projects, activeCategory]);
```

**The rule:** Only reach for `useMemo` when you can measure a real performance problem. Premature optimization adds complexity without benefit.

## 3. useCallback — Stable Function References

Functions defined inside a component are recreated on every render. This matters when you pass them as props to memoized children — a new function reference breaks `React.memo`'s equality check.

```jsx
const handleDelete = useCallback((id) => {
  setItems(prev => prev.filter(item => item.id !== id));
}, []); // Empty deps = stable reference
```

**Pair it with React.memo:** `useCallback` only makes sense when the receiving component is wrapped in `React.memo`. Otherwise you're adding overhead for no gain.

## 4. Code Splitting with React.lazy

Don't ship your entire app on the first load. Split routes and heavy components into separate chunks that load on demand.

```jsx
import { lazy, Suspense } from 'react';

const Dashboard = lazy(() => import('./pages/Dashboard'));
const Analytics = lazy(() => import('./pages/Analytics'));

function App() {
  return (
    <Suspense fallback={<Spinner />}>
      <Routes>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/analytics" element={<Analytics />} />
      </Routes>
    </Suspense>
  );
}
```

This alone can cut your initial bundle size by 40–60% on larger apps. Every route that isn't the landing page is a candidate for lazy loading.

## 5. Virtualize Long Lists

Rendering 1,000 list items into the DOM is a performance disaster. Virtualization renders only the items currently visible in the viewport.

```bash
npm install @tanstack/react-virtual
```

```jsx
import { useVirtualizer } from '@tanstack/react-virtual';

function VirtualList({ items }) {
  const parentRef = useRef(null);

  const virtualizer = useVirtualizer({
    count: items.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 60,
  });

  return (
    <div ref={parentRef} style={{ height: '400px', overflow: 'auto' }}>
      <div style={{ height: virtualizer.getTotalSize() }}>
        {virtualizer.getVirtualItems().map(virtualItem => (
          <div
            key={virtualItem.key}
            style={{ transform: `translateY(${virtualItem.start}px)` }}
          >
            {items[virtualItem.index].name}
          </div>
        ))}
      </div>
    </div>
  );
}
```

I used this on a project with 5,000 rows — render time dropped from 3.2s to under 100ms.

## The Golden Rule

**Measure before you optimize.** Use React DevTools Profiler to identify actual bottlenecks. Applying all five techniques blindly adds complexity and can actually slow things down. Profile first, optimize second.

These five tools — `memo`, `useMemo`, `useCallback`, lazy loading, and virtualization — cover 90% of React performance problems you'll encounter in real projects. Master them and your UIs will stay fast no matter how complex they get.
