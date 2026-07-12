---
title: 'System Design for Beginners: Where to Start'
excerpt: 'System design interviews terrify most junior devs. Here is the mental model I built to stop feeling lost and start thinking like a senior engineer.'
author: 'Satyam Singh'
publishedAt: '2026-06-03T10:00:00Z'
category: 'System Design'
tags: ['system design', 'backend', 'architecture', 'interviews']
featuredImage: '/airo-assets/images/blog/system-design'
seoTitle: 'System Design for Beginners: A Practical Starting Point'
seoDescription: 'A beginner-friendly guide to system design — covering scalability, databases, caching, load balancing, and how to approach design interviews.'
published: true
---

# System Design for Beginners: Where to Start

Six months ago, system design felt like a foreign language to me. Load balancers, sharding, CAP theorem — I'd nod along in videos and immediately forget everything. Then I found a framework that made it click.

Here's the mental model I use now.

## Start With the Requirements

Every system design problem starts with two types of requirements:

**Functional requirements** — what the system does:
- Users can post tweets
- Users can follow other users
- Feed shows posts from followed users

**Non-functional requirements** — how well it does it:
- 99.9% uptime
- Feed loads in under 200ms
- Supports 100 million daily active users

Most beginners skip non-functional requirements. Don't. They determine every architectural decision you make.

## Estimate the Scale

Back-of-envelope math is a core system design skill. Before designing anything, estimate:

- **Daily Active Users (DAU):** How many people use this daily?
- **Requests per second (RPS):** DAU × average requests per day ÷ 86,400
- **Storage:** How much data is written per day? Per year?
- **Bandwidth:** How much data is read/written per second?

**Example for a Twitter-like system:**
- 100M DAU
- Each user makes ~10 requests/day
- RPS = 100M × 10 / 86,400 ≈ **11,500 RPS**
- Each tweet is ~280 bytes, 500M tweets/day = **140 GB/day** of storage

These numbers tell you whether a single server can handle the load (spoiler: it can't).

## The Core Components

Every large-scale system uses some combination of these building blocks:

### Load Balancer
Distributes incoming traffic across multiple servers. Prevents any single server from becoming a bottleneck. Think of it as a traffic cop for your API.

### Database — SQL vs NoSQL
- **SQL (PostgreSQL, MySQL):** Strong consistency, complex queries, ACID transactions. Use for financial data, user accounts, anything relational.
- **NoSQL (MongoDB, Cassandra):** Horizontal scaling, flexible schema, high write throughput. Use for social feeds, logs, unstructured data.

### Caching
Reading from a database on every request is slow. Cache frequently-accessed data in memory (Redis, Memcached) for sub-millisecond reads.

```
User requests feed → Check Redis cache → Cache hit? Return instantly.
                                       → Cache miss? Query DB, store in Redis, return.
```

Cache invalidation (knowing when to update the cache) is one of the hardest problems in distributed systems. Start simple: set a TTL (time-to-live) and expire entries after N seconds.

### Message Queues
When you need to decouple services or handle spikes in traffic, use a message queue (Kafka, RabbitMQ, SQS). Instead of processing everything synchronously, producers push jobs to a queue and consumers process them at their own pace.

**Example:** User uploads a video → push to queue → separate service handles encoding asynchronously. The user gets an immediate response; the heavy work happens in the background.

### CDN (Content Delivery Network)
Static assets (images, CSS, JS) should be served from a CDN — a network of servers distributed globally. Users get files from the nearest server, reducing latency dramatically.

## The CAP Theorem (Simplified)

In a distributed system, you can only guarantee two of three:

- **Consistency:** Every read gets the most recent write
- **Availability:** Every request gets a response (even if it's stale)
- **Partition Tolerance:** System works even if network partitions occur

Network partitions are inevitable in distributed systems, so you're really choosing between **consistency** and **availability**.

- Banking app? Choose consistency. A stale balance is dangerous.
- Social media feed? Choose availability. Seeing a post 2 seconds late is fine.

## A Framework for Design Interviews

When you get a system design question, follow this structure:

1. **Clarify requirements** (5 min) — ask about scale, features, constraints
2. **Estimate scale** (5 min) — DAU, RPS, storage
3. **High-level design** (10 min) — draw the major components
4. **Deep dive** (15 min) — pick 2-3 components to detail
5. **Identify bottlenecks** (5 min) — where does this break? How do you fix it?

The interviewer wants to see your thought process, not a perfect answer. Think out loud.

## What to Study Next

Once you have this foundation, go deeper on:

- **Database indexing** — why queries slow down and how indexes fix them
- **Consistent hashing** — how to distribute data across servers without reshuffling everything
- **Rate limiting** — protecting your API from abuse
- **Database replication** — primary-replica setups for read scaling

System design is a skill you build over years. But with this framework, you have a starting point that actually makes sense.
