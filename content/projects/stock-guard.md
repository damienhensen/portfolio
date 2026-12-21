---
featured: false

title: StockGuard
description: A Laravel API for reserving stock safely when multiple requests arrive at once, using PostgreSQL transactions, idempotency keys, and k6 tests.

type: Personal Project

date: 2026-10-31 01:30

tags:
  - PHP
  - Laravel
  - PostgreSQL
  - Docker
  - PHPUnit
  - k6
  - Concurrency
  - Idempotency

demo:
  source: https://github.com/damienhensen/StockGuard

problem:
  title: The Problem
  text: Reserving a product seems simple until several customers try to get the last items at the same time. Two requests can read the same stock quantity and both decide there is enough available. Retrying a request can also create a second reservation by mistake. I wanted to build a small API that handles both problems and keeps the stock correct.
  points:
    - Several requests may read the same stock before it is updated.
    - Stock changes and reservation records need to succeed or fail together.
    - Repeated requests should not reserve the same items twice.
    - The final stock balance needs to stay correct under concurrent load.

solution:
  title: The Solution
  text: I built StockGuard with Laravel and PostgreSQL. Each reservation uses a database transaction and locks the product row before checking and updating the available stock. Idempotency keys let clients retry successful requests without creating duplicate reservations. I used PHPUnit to test the API and k6 to send concurrent requests, then checked the database to make sure no stock was oversold.
  points:
    - Retrieve product information and available stock through a REST API.
    - Reserve items using PostgreSQL transactions and row-level locking.
    - Return an existing reservation when a successful request is repeated.
    - Reject requests with insufficient stock or conflicting idempotency keys.
    - Use database constraints to protect stock values and reservation uniqueness.
    - Test concurrent requests and check the resulting stock balance.

architecture:
  title: How It Works
  description: Nginx passes requests to Laravel through PHP-FPM, which uses multiple workers to handle requests concurrently. When a reservation starts, Laravel opens a PostgreSQL transaction and locks the product row with SELECT FOR UPDATE. It checks for an existing reservation with the same idempotency key and then checks the available stock. If the request can proceed, it updates the stock and creates the reservation in the same transaction. PostgreSQL constraints provide additional checks, while Docker Compose runs the local services. PHPUnit covers the API behavior, and k6 tests concurrent requests.
  tags:
    - Laravel REST API
    - PostgreSQL Transactions
    - Row-Level Locking
    - Idempotency Keys
    - Database Constraints
    - k6 Load Testing

code:
  filename: benchmarks/verify.sql
  language: sql
  content: |
    SELECT
        p.id,
        p.initial_stock,
        p.available_quantity,
        COUNT(r.id) AS reservation_count,
        COALESCE(SUM(r.quantity), 0) AS reserved_quantity,
        p.available_quantity >= 0
        AND p.available_quantity + COALESCE(SUM(r.quantity), 0) = p.initial_stock AS invariant_ok
    FROM
        products p
        LEFT JOIN reservations r ON r.product_id = p.id
    WHERE
        p.sku = 'GPU-RTX-001'
    GROUP BY
        p.id;

screenshots: []

technicalAnalysis:
  title: Technical Decisions

  decisions:
    - title: Locking The Product Row
      description: I used PostgreSQL transactions with SELECT FOR UPDATE to prevent requests from checking and changing the same product's stock independently. The lock stays in place until the transaction finishes. This keeps the stock deduction and reservation creation together, so a failed operation can be rolled back without leaving an incorrect stock balance.

    - title: Handling Repeated Requests
      description: Each reservation request includes an Idempotency-Key header. If a successful request is repeated with the same key and quantity, the API returns the existing reservation without reducing the stock again. Reusing the key with a different quantity returns a conflict. A unique database constraint also prevents duplicate product and key combinations.

    - title: Keeping Stock Consistent
      description: I added PostgreSQL constraints to prevent negative stock, invalid reservation quantities, and duplicate idempotency keys. After each load test, I also checked that the remaining stock plus all reserved quantities equaled the initial stock. This helped verify the actual database state instead of relying only on successful API responses.

    - title: Testing Concurrent Requests With k6
      description: I used k6 to run two scenarios with 100 virtual users. With separate keys and 10 items available, each of the three runs created 10 reservations and rejected 90 requests. With one shared key, each run created one reservation and returned 99 replays. All database checks passed. These were short tests on my local machine, not measurements of sustained production capacity.

challenge:
  title: Preventing Overselling
  description: The main challenge was keeping stock correct when many requests reached the same product at nearly the same time. Checking the available quantity before updating it is not enough if another request can change that quantity in between. I used row-level locking to keep the check and update together, and transactions to roll back both changes if something failed. I also had to handle repeated requests without creating extra reservations. The k6 tests helped me check these situations with concurrent requests rather than only testing them one at a time.

lessons:
  title: What I Learned

  items:
    - title: Understanding Race Conditions
      description: Code that works for one request can behave differently when several requests access the same data. Testing concurrent reservations made that problem easier to see and understand.

    - title: Keeping Changes In One Transaction
      description: Updating the stock and creating a reservation must happen together. Transactions, row locks, and rollback tests helped me keep those changes consistent when an operation failed.

    - title: Making Requests Safe To Retry
      description: I learned how idempotency keys prevent repeated successful requests from creating extra reservations. I also had to define what should happen when the same key is used with different data.

    - title: Checking The Database After Load Tests
      description: HTTP responses alone do not prove that the stock is correct. I used k6 to test concurrent requests and a separate SQL query to verify the remaining stock and reservation totals afterward.
---
