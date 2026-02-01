# **App Name**: CloudFace

## Core Features:

- Cloud Photo and Video Uploads: Automatically upload photos and videos to the cloud as they are taken. Supports files up to 5GB each, photos and videos only, ensure full quality is stored, with user auth based buckets to ensure other users dont see each others files.  Total file limit quota of 1GB.
- AI Face Identification: Use AI to identify and group faces in uploaded photos.
- User-Editable Face Tags: Allow users to manually tag and edit face identifications.
- Browse by Recognized Individuals: Enable users to browse photos filtered by recognized individuals.
- AI Suggestion Refinement Tool: Use a generative AI tool to allow the user to clarify ambiguous groupings of faces.
- NSFW Content Detection: Use AI to detect and filter Not Safe For Work (NSFW) content.
- AI Image and Video Detection with Smart Search: Photos and videos can be searched by what's also in them + its metadata
- Backend Async Algorithms: Backend async algorithms to help the AI get better at recognition over time
- AI Model Generation and Training: Generate and train an AI model that specializes in face and body detection with an option to use AI to generate more content of the person identified in one click.
- AI Debugging and Error Handling: AI debugging and error handling to ensure bugs are easy to identify and fix with extreme specificity
- AI Telemetry: Ensure AI telemetry so models aren't isolated or making redundant API calls.
- Admin User Management: Admin user management that allows me to see and moderate all content, raise quotas, or add/remove files without needing to login to the user's account.
- PayPal SDK Checkout Implementation: Implementation of the PayPal SDK for in-app checkouts and payments.
- Additional Storage Purchases: Allow users via PayPal to purchase more storage with the payment system being able to be disabled or enabled in real time from the admin panel. If disabled a request email is sent instead of a payment window.
- User Authentication: User authenication with a username, password, email, and birthday, all fields required

## Style Guidelines:

- Primary color: Saturated blue (#ffffff) for a modern, techy feel that doesn't clash with detected skintones.
- Background color: True black (#000000) for an iOS-inspired aesthetic.
- Accent color: Pale blue (#ffffff) to provide contrast while remaining harmonious with the primary color.
- Body and headline font: 'Inter' sans-serif for a clean, modern appearance.
- Use minimalist icons in white (#FFFFFF) to match the iOS aesthetic.
- Employ a grid-based layout for photo browsing with rounded corners to mimic iOS design. Adhere strictly to a mobile first only design even for desktop and tablet, with an extreme focus on following Apple's design philosophy.
- Incorporate subtle animations for transitions and loading states to provide a smooth user experience.