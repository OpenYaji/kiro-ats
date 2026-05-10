# Library Utilities
Zone: **SERVER**

This directory is for business logic, database clients, and server-side utilities.
Code here is executed on the server and never sent to the browser.

**Rule:** You can safely access DBs and private environment variables here.
**Warning:** Never import modules from this directory into Client Components.
