---
featured: false

title: FixMyCity
description: A Vue and Spring Boot application for reporting local problems, viewing them on a map, and following their progress.

type: School Assignment

date: 2026-06-05 23:16

tags:
  - Vue
  - Spring Boot
  - MySQL
  - Docker
  - JWT
  - Cypress
  - S3

demo:
  source: https://github.com/damienhensen/fix-my-city

cover:
  src: /images/projects/fixmycity/feed.png
  alt: FixMyCity issue reporting dashboard
  type: desktop

problem:
  title: The Problem
  text: Reporting a problem in your neighbourhood should be straightforward. Users need to explain what is wrong and where it is, but they also need to know what happens after submitting a report. Administrators need a way to review those reports and keep their status up to date.
  points:
    - Users need an easy way to report problems in their neighbourhood.
    - Images and location data help explain the problem.
    - Users need to be able to follow the progress of their reports.
    - Administrators need an overview of reports and their current status.

solution:
  title: The Solution
  text: FixMyCity lets users submit reports with images and a location, browse reports in a feed or on a map, and track their own submissions. Administrators can manage reports through a separate dashboard. When they change a report's status, the user receives a notification.
  points:
    - Submit reports with images and location data.
    - Filter reports by tag, urgency, and status.
    - Browse reports in a feed or on an interactive map.
    - Manage reports and update their status through an admin dashboard.
    - Receive notifications when a report's status changes.

architecture:
  title: How It Works
  description: The Vue frontend communicates with a Spring Boot REST API, which stores application data in MySQL. Images are stored in S3, and JWT access tokens and refresh tokens handle authentication. The backend checks access to protected features, including report management and administrative actions. Docker is used to package the services for deployment.
  tags:
    - Vue
    - REST API
    - JWT Auth
    - MySQL
    - S3
    - Docker

code:
  filename: NotificationService.java
  language: java
  content: |
    public void notificationAfterUpdate(
        Issue issue,
        Status issueStatus
    ) {
        StringBuilder message = new StringBuilder();

        message.append("The status of the post with title: \"")
            .append(issue.getTitle())
            .append("\" was changed to ");

        switch (issueStatus) {
            case OPEN -> message.append("open.");
            case IN_PROGRESS -> message.append("in progress.");
            case COMPLETED -> message.append("completed.");
            default -> message.append("unknown status.");
        }

        NotificationRequest request = new NotificationRequest();
        request.setMessage(message.toString());
        request.setRead(false);

        saveNotification(request, issue.getUser(), issue);
    }

screenshots:
  - src: /images/projects/fixmycity/home.png
    alt: FixMyCity landing page
    type: desktop

  - src: /images/projects/fixmycity/feed.png
    alt: Issue feed with filtering and status tracking
    type: desktop

  - src: /images/projects/fixmycity/map.png
    alt: Interactive map showing issue locations
    type: desktop

  - src: /images/projects/fixmycity/profile.png
    alt: User profile and submitted reports
    type: desktop

  - src: /images/projects/fixmycity/admin.png
    alt: Administrative issue management dashboard
    type: desktop

technicalAnalysis:
  title: Technical Decisions

  decisions:
    - title: Separate Frontend And Backend
      description: The Vue frontend and Spring Boot backend communicate through a REST API. Keeping them separate made it possible to develop, test, and deploy each application independently.

    - title: Checking Access In The Backend
      description: The application uses JWT access tokens and refresh tokens for authentication. The backend checks who is making a request and whether they are allowed to perform the action, including managing reports, accessing profile data, and using admin features.

    - title: Connecting Reports And Notifications
      description: Reports connect several parts of the application, including users, images, locations, and statuses. When an administrator updates a report's status, the backend creates a notification for the user who submitted it.

    - title: Testing And Deployment
      description: The project uses Docker for deployment and Cypress for end-to-end testing. Automated deployments and tests helped check that existing user flows still worked as the application changed.

challenge:
  title: Connecting The Features
  description: The main challenge was getting all the features to work together. Authentication affects protected pages, image access, profiles, report ownership, and admin permissions. A status update also needs to reach the right user through a notification. Keeping these responsibilities separate made the code easier to follow while still allowing the features to work together.

lessons:
  title: What I Learned

  items:
    - title: Building A Complete Application
      description: This project brought together frontend pages, backend endpoints, database storage, authentication, image uploads, notifications, and a map. It gave me experience with how changes in one part of an application affect the others.

    - title: Organizing A Spring Boot Backend
      description: The backend separates request handling, business logic, database access, and security into controllers, DTOs, services, repositories, and configuration classes. This made it easier to find the right place for new code and changes.

    - title: Reusing Frontend Logic
      description: Shared services and composables handle recurring tasks such as authenticated requests, session management, image loading, uploads, and flash messages. This reduced repeated logic across pages.

    - title: Taking The Application Beyond Local Development
      description: I worked with Docker, environment configuration, CI/CD, and separate test and production deployments. This helped me understand what is needed to run and update an application outside my own development environment.
---
