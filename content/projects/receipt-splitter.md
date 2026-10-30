---
featured: false

title: Receipt Splitter
description: A Flutter application for scanning receipts, splitting expenses between people, and keeping track of who still needs to pay.

type: School Assignment

date: 2026-06-06 19:11

tags:
  - Flutter
  - Dart
  - Drift
  - SQLite
  - Provider
  - OCR
  - ML Kit

demo:
  source: https://github.com/damienhensen/receipt-splitter

cover:
  src: /images/projects/receiptsplitter/dashboard.jpg
  alt: Receipt Splitter dashboard showing open settlements and bill summaries
  type: mobile

problem:
  title: The Problem
  text: Splitting a receipt gets more complicated when people pay for different items or only pay back part of what they owe. I wanted to build an application that helps enter receipt items and keeps track of the expenses, who paid, and what everyone still owes.
  points:
    - Entering every receipt item by hand takes time.
    - Different people can pay for different expenses.
    - Each expense may need to be split between a different group of people.
    - Bills and payments need to remain available after closing the application.

solution:
  title: The Solution
  text: Receipt Splitter lets users scan a receipt or select an image from their gallery. The application reads the text and turns detected items into an editable bill draft. Users can then add participants, assign who paid, and split each expense. Once the bill is finalized, the application tracks the remaining payments. All data is stored locally on the device.
  points:
    - Capture a receipt with the camera or select one from the gallery.
    - Crop the image before text recognition.
    - Turn detected receipt items into expenses that can be reviewed and edited.
    - Assign payers and split expenses between selected participants.
    - Keep track of draft, open, and settled bills.
    - View outstanding amounts and who still owes money from the dashboard.

architecture:
  title: How It Works
  description: The Flutter screens use Provider-backed ViewModels to manage state and user actions. A repository handles storage through Drift and SQLite, with mappers converting database rows into models used by the application. Receipt scanning follows a separate flow. The user selects or captures an image, crops it, and runs it through ML Kit text recognition. A parser turns the recognized text into receipt items, which are saved as draft expenses for review.
  tags:
    - Flutter UI
    - Provider ViewModels
    - Drift Repository
    - SQLite Persistence
    - OCR Pipeline
    - Receipt Parsing

code:
  filename: receipt_parser.dart
  language: dart
  content: |
    static List<ReceiptItem> parse(String rawText) {
      final lines = rawText
          .split('\n')
          .map(_normalizeLine)
          .where((line) => line.isNotEmpty)
          .toList();

      final separatedItems = _parseSeparatedItemsAndPrices(lines);
      if (separatedItems.isNotEmpty) {
        return separatedItems;
      }

      final inlineItems = _parseInlineItems(lines);
      return inlineItems;
    }

screenshots:
  - src: /images/projects/receiptsplitter/dashboard.jpg
    alt: Dashboard showing outstanding payments, recent drafts, and bill summaries
    type: mobile

  - src: /images/projects/receiptsplitter/settled.jpg
    alt: Bills overview organized into draft, open, and settled categories
    type: mobile

  - src: /images/projects/receiptsplitter/bill-draft.jpg
    alt: Bill draft with participants and imported expenses ready for review
    type: mobile

  - src: /images/projects/receiptsplitter/bill.jpg
    alt: Bill details showing participants, expenses, payers, and outstanding amounts
    type: mobile

  - src: /images/projects/receiptsplitter/debtors.jpg
    alt: Overview of each participant's outstanding balance across bills
    type: mobile

technicalAnalysis:
  title: Technical Decisions

  decisions:
    - title: Turning Scanned Text Into Expenses
      description: ML Kit handles text recognition, and a separate parser turns that text into receipt items. The items become draft expenses so users can review and correct them before finalizing the bill.

    - title: Storing Everything Locally
      description: I used Drift and SQLite to store bills, people, participants, expenses, and splits on the device. This lets the application work without a backend while keeping relationships between the data explicit.

    - title: Separating Database Access
      description: A BillRepository handles database access, while mapper classes convert Drift rows into application models. This keeps database-specific code out of the screens.

    - title: Managing Screen State With ViewModels
      description: Provider-backed ViewModels handle screen state, subscriptions, validation, and user actions. Widgets display that state and pass actions to the ViewModel, keeping bill and payment logic outside the UI.

    - title: Calculating Summaries From Existing Data
      description: Dashboard totals and outstanding balances are calculated from bills, expenses, and splits. Keeping these values calculated avoids storing separate totals that also need to be updated after every change.

    - title: Checking Bills Before Finalization
      description: Bills start as drafts. Before a bill can be opened, each expense needs a payer and valid splits. The bill becomes settled once all splits are fully paid.

challenge:
  title: From Receipt Scan To Settled Bill
  description: The main challenge was connecting receipt scanning to the rest of the application. Recognized text can contain mistakes, so users need to be able to correct the imported items. Those items then need payers, participants, and valid splits before the bill can be finalized. Partial payments also affect the remaining balances and settlement status. Keeping parsing, validation, and payment calculations separate helped make this flow easier to manage.

lessons:
  title: What I Learned

  items:
    - title: Structuring A Flutter Application
      description: I used separate screens, widgets, ViewModels, services, and repositories to keep UI code apart from storage and payment logic.

    - title: Modeling Related Data
      description: Bills, people, participants, expenses, and splits each have their own role in the database. Working out those relationships was an important part of supporting different payers and partial payments.

    - title: Working With OCR Output
      description: Text recognition is only one part of scanning a receipt. I also needed to parse the output into useful items and give users a way to correct the result before using it in a bill.

    - title: Keeping Balances And Statuses Consistent
      description: Payments affect individual splits, participant balances, bill status, and dashboard summaries. Calculating these values from the underlying expense and payment data helped keep them consistent.
---
