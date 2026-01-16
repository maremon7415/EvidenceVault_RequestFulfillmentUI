# SentryLink Comply - Phase A

## Project Overview

SentryLink Comply Phase A is a compliance evidence management system that helps organizations manage their compliance documentation, track evidence versions, and respond to buyer compliance requests. The application provides a vault for storing compliance evidence, managing versions, and fulfilling buyer requests with relevant documentation.

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **State Management**: React local state only
- **Routing**: Next.js App Router with dynamic routes
- **No Backend**: All data is mocked from JSON

## Local Setup Instructions

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run the development server**:
   ```bash
   npm run dev
   ```

3. **Open in browser**:
   ```
   http://localhost:3000/vault
   ```

## Key Assumptions

- **No Authentication**: The system does not implement authentication or authorization
- **Mocked Data**: All evidence and requests are loaded from mock JSON files in `data/`
- **Local State Only**: All state changes persist only in the client session, not in a database
- **URL Query Parameters**: Filters in the vault persist in URL query strings for shareability
- **No Backend**: No API routes or database connections are required
- **Single User**: The application assumes a single user context without multi-tenant support

## Reusable Components Used

The application implements three reusable components used across multiple screens:

1. **Modal** (`components/common/modal.tsx`)
   - Used for uploading new evidence versions
   - Used for fulfilling buyer requests
   - Provides consistent dialog experience

2. **Table** (`components/common/table.tsx`)
   - Used in Evidence Vault list view
   - Used in Buyer Requests list view
   - Supports row selection, custom cell rendering, and bulk actions

3. **StatusChip** (`components/common/status-chip.tsx`)
   - Used in Evidence Vault to display evidence status
   - Used in Buyer Requests to display request status
   - Provides visual status indicators (valid, expired, pending)

## What Is Mocked

### Data Files
- **Evidence**: `data/evidence.ts` - Contains 6 sample compliance documents with versions
- **Requests**: `data/requests.ts` - Contains 4 sample buyer requests

### Features
- File uploads: No actual file upload; the upload form is a mock interface
- Document storage: Files are not actually stored; data persists only in local state
- User tracking: "Uploaded by" fields use mock usernames
- File sizes: Mock file sizes are displayed

## Routes

- `/vault` - Evidence Vault list with filters
- `/vault/[id]` - Evidence detail view with version history
- `/requests` - Buyer request to-do list

## Features Implemented

### Evidence Vault (Screen A)
- **Table Display**: 7-column table (Doc Name, Doc Type, Status, Expiry, Versions, Last Updated, Actions)
- **Filters**:
  - Doc Type dropdown (certificate, report, document)
  - Status dropdown (valid, expired, pending)
  - Expiry filter (expired, expiring soon, all)
  - Search by name
- **URL Persistence**: All filters sync with URL query parameters
- **Bulk Actions**: Checkbox selection with "Add to Pack" button
- **Actions**: View button navigates to detail page

### Evidence Detail (Screen B)
- **Metadata Display**: Name, Type, Status, Expiry, Last Updated
- **Version History**: List of all versions with upload date, user, notes, file size
- **Version Upload**: Modal to add new versions with notes and optional expiry date
- **Auto-increment**: Version numbers increment automatically

### Buyer Requests (Screen C)
- **Request List**: Table showing Doc Type, Due Date, Status
- **Fulfill Action**: Button to fulfill pending requests
- **Fulfill Modal**:
  - Option A: Select existing evidence from vault
  - Option B: Create new evidence (mock form)
- **Status Updates**: Request status changes to "Fulfilled" on submission

## Code Quality

- Clean, typed React components with TypeScript
- Modular component structure
- Production-style code organization
- No console errors
- Follows React best practices
- Semantic HTML with accessibility considerations

## Future Enhancements

- Backend API integration for data persistence
- Database schema for evidence and requests
- User authentication and authorization
- Real file upload and storage
- Advanced filtering and sorting
- Evidence expiry notifications
- Audit logging

## Notes

- The application is fully functional without a backend
- All state changes are local and reset on page reload
- Filter persistence is achieved through URL query parameters
- The modal component is reused across multiple features for consistency
