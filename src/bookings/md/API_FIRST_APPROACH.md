# Booking Module Introduction

## API First Approach

Before we start implementation, we define what the booking module should expose to the frontend and mobile applications.

This is called an API first approach.

Instead of starting from the database or the service code, we first answer these questions:

1. What actions can the user do?
2. What data does each action need?
3. What should the API return?
4. What business rules must be protected by the backend?
5. Which users are allowed to call each endpoint?

After the API contract is clear, the implementation becomes easier because every controller, DTO, use case, validation, and response type has a clear purpose.

## Module Goal

The booking module allows guests to reserve units and allows guests and hosts to manage the booking lifecycle.

The module is responsible for:

- checking if a unit is available for selected dates
- validating booking rules before creation or update
- calculating booking price from number of days and unit price per day
- calculating VAT from app settings
- creating booking requests with pending status
- allowing booking status changes such as accepted, declined, or canceled
- sending notifications and emails when booking status changes
- allowing users to list, view, update, and rate bookings

The important design idea is that booking dates belong to the booking collection, not the unit collection.

The unit contains the unit information and price. The booking contains the selected dates, status, guest count, calculated amount, and lifecycle data.

## Short Description

In this section, we will build a complete booking workflow.

A guest will first check availability, then create a booking request. The host can manage the request by accepting or declining it. Both sides can view booking details, and the system keeps availability correct by checking accepted bookings for date conflicts.

## Main Business Rules

1. Check-in date must be before check-out date.
2. Booking dates must be in the future.
3. Number of guests must not exceed the unit maximum capacity.
4. A unit cannot be booked twice for overlapping accepted dates.
5. Total amount is calculated by the backend, not trusted from the client.
6. VAT is loaded from app settings.
7.  Emails notifications are sent when important booking events happen.
8. Users can only manage bookings they are allowed to access.

## APIs Overview

| API | Method | Auth | Goal |
| --- | --- | --- | --- |
| `/bookings/check-availability` | `GET` | Public | Check if a unit can be booked for selected dates and preview the price |
| `/bookings` | `POST` | User | Create a booking request |
| `/bookings` | `GET` | User | List bookings for guest or host screens |
| `/bookings/:bookingId` | `GET` | User | View one booking details |
| `/bookings/:bookingId` | `PATCH` | User | Update booking dates, guest count, or notes |
| `/bookings/:bookingId/update-status` | `PATCH` | User | Change booking status |
| `/bookings/:bookingId/rate` | `PUT` | User | Rate the unit after booking |

## 1. Check Availability API

### UI Mockup

```text
+--------------------------------------------------+
| Unit Details Page                                |
+--------------------------------------------------+
| Ocean View Apartment                             |
| Price: 100 / day                                 |
| Capacity: 4 guests                               |
+--------------------------------------------------+
| Check-in        [ 2026-07-10 ]                   |
| Check-out       [ 2026-07-13 ]                   |
| Adults          [ 2 ]                            |
| Kids            [ 1 ]                            |
|                                                  |
| [ Check Availability ]                           |
+--------------------------------------------------+
| Available                                        |
| 3 nights x 100 = 300                             |
| VAT = 42                                         |
| Total = 342                                      |
|                                                  |
| [ Continue To Booking ]                          |
+--------------------------------------------------+
```

The frontend uses this API when the guest selects dates and guest count on the unit details page.

### Endpoint

`GET /bookings/check-availability`

### What It Takes

Query params:

- `unit`
- `bookingPeriodStartDate`
- `bookingPeriodEndDate`
- `adultsCount`
- `kidsCount`

### What It Returns

`AvailabilityResponseDto`:

- `available`
- `daysCount`
- `pricePerDay`
- `bookingAmount`
- `vatAmount`
- `totalAmount`

### Benefit

This API lets the guest know if the unit is available before creating a booking.

It also shows a price preview, so the client application does not calculate booking amount or VAT by itself.

## 2. Create Booking API

### UI Mockup

```text
Booking Review Page

Unit: Ocean View Apartment
Dates: 2026-07-10 to 2026-07-13
Guests: 2 adults, 1 kid

Price Summary
Nights: 3
Price per day: 100
Booking amount: 300
VAT: 42
Total: 342

Notes
[ I will arrive around 8 PM               ]

[ Request Booking ]

Status after submit: Pending
```

The frontend uses this API after the guest confirms the selected dates, guests, and notes.

### Endpoint

`POST /bookings`

### What It Takes

Request body:

- `unit`
- `bookingPeriodStartDate`
- `bookingPeriodEndDate`
- `adultsCount`
- `kidsCount`
- `notes`

### What It Returns

`BookingResponseDto`:

- booking id
- user
- unit
- booking dates
- guest counts
- price details
- booking status
- notes
- created date

### Benefit

This API creates the booking request.

The backend validates availability and capacity, calculates the amount, stores the booking, and sends a email notification to the host.

The first status is usually pending, because the host still needs to accept or decline the request.

## 3. Find Bookings API

### UI Mockup

```text
My Bookings Page

Filters
Status      [ Pending v ]
Date From   [ 2026-07-01 ]
Date To     [ 2026-07-31 ]

-------------------------------------------------
Booking #1021
Ocean View Apartment
2026-07-10 to 2026-07-13
Total: 342
Status: Pending
[ View Details ]
-------------------------------------------------
Booking #1014
City Studio
2026-06-01 to 2026-06-05
Total: 480
Status: Accepted
[ View Details ]
-------------------------------------------------

[ Previous ] Page 1 [ Next ]
```

The frontend uses this API to build listing screens for guests and hosts.

### Endpoint

`GET /bookings`

### What It Takes

Query params:

- pagination params
- `user`
- `unit`
- `unitOwner`
- `status`
- `unitType`
- `bookingPeriodStartDate`
- `bookingPeriodEndDate`
- `bookingId`
- `sortByCreatedAt`

### What It Returns

Paginated list of `BookingResponseDto`.

### Benefit

This API supports booking management screens.

Guests can view their bookings, and hosts can view booking requests for their units.

## 4. Find Booking By Id API

### UI Mockup

```text
Booking Details Page

Booking #1021
Status: Pending

Unit
Ocean View Apartment

Guest
Ahmed Mohamed

Dates
Check-in: 2026-07-10
Check-out: 2026-07-13

Guests
Adults: 2
Kids: 1

Price
Booking amount: 300
VAT: 42
Total: 342

Notes
I will arrive around 8 PM
```

The frontend uses this API when the user opens one booking from a list.

### Endpoint

`GET /bookings/:bookingId`

### What It Takes

Route param:

- `bookingId`

### What It Returns

One `BookingResponseDto`.

### Benefit

This API is used for the booking details page.

It gives the frontend all information needed to show the selected booking, including dates, unit, status, price, and notes.

## 5. Update Booking API

### UI Mockup

```text
Edit Booking Page

Booking #1021
Current Status: Pending

Check-in        [ 2026-07-11 ]
Check-out       [ 2026-07-14 ]
Adults          [ 2 ]
Kids            [ 0 ]
Notes           [ Updated arrival time      ]

Updated Price Preview
3 nights x 100 = 300
VAT = 42
Total = 342

[ Save Changes ]
```

The frontend uses this API when a guest edits a booking request before the booking is finalized.

### Endpoint

`PATCH /bookings/:bookingId`

### What It Takes

Route param:

- `bookingId`

Request body:

- `bookingPeriodStartDate`
- `bookingPeriodEndDate`
- `adultsCount`
- `kidsCount`
- `notes`

### What It Returns

Updated `BookingResponseDto`.

### Benefit

This API allows the guest to update a booking request before the final decision.

The backend reruns validation and recalculates price when dates or guest counts change.

## 6. Update Booking Status API

### UI Mockup

```text
Host Booking Request Page

Booking #1021
Guest: Ahmed Mohamed
Unit: Ocean View Apartment
Dates: 2026-07-10 to 2026-07-13
Guests: 2 adults, 1 kid
Total: 342

Status: Pending

[ Accept Booking ]  [ Decline Booking ]

Cancel or decline reason
[ The unit is unavailable for maintenance ]

[ Submit Status Change ]
```

The frontend uses this API when the host accepts or declines a request, or when a user cancels a booking.

### Endpoint

`PATCH /bookings/:bookingId/update-status`

### What It Takes

Route param:

- `bookingId`

Request body:

- `bookingStatus`
- `cancelReason`

### What It Returns

Updated `BookingResponseDto`.

### Benefit

This API controls the booking lifecycle.

It is used when a host accepts or declines a booking request, or when a booking is canceled.

When the status changes, the system can update availability rules by relying on accepted bookings and notify the related users by email and in-app notification.

## 7. Rate Booking API

### UI Mockup

```text
Rate Your Stay

Booking #1014
City Studio
2026-06-01 to 2026-06-05

How was your stay?

Rating
[ 1 ] [ 2 ] [ 3 ] [ 4 ] [ 5 ]

Comment
[ The unit was clean and the host was helpful... ]

[ Submit Rating ]
```

The frontend uses this API after the booking is completed and the guest wants to rate the unit.

### Endpoint

`PUT /bookings/:bookingId/rate`

### What It Takes

Route param:

- `bookingId`

Request body:

- `clientRateOnTheUnit`
- `clientComment`

### What It Returns

`void`

### Benefit

This API allows the guest to rate the unit after the booking experience.

It keeps rating behavior connected to a real booking, which helps prevent random ratings from users who did not book the unit.

## Suggested Video Flow

1. Start with the real user journey: check availability, request booking, host accepts or declines, guest sees status.
2. Show the API list before opening the code.
3. Explain why the backend calculates price and VAT.
4. Explain why accepted bookings are the source of truth for availability.
5. Explain that every endpoint will be implemented through a use case.
6. Then move to the implementation videos one by one.

This makes students understand the feature from the product and API contract first, then they can connect each use case to a real business action.