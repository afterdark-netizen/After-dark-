# Video submission safety requirements

Video uploads must remain disabled until every requirement below is implemented and tested.

## Before accepting a submission
- Require a signed-in account and independent age verification for the uploader.
- Verify that every person depicted is an adult. Never rely only on a checkbox or the uploader's statement.
- Obtain documented, informed permission from every person depicted, including permission for the intended distribution.
- Confirm the uploader owns or is licensed to distribute the video.
- Reject hidden-camera, coerced, manipulated, impersonation, or otherwise non-consensual intimate material.
- Provide a clear report, urgent removal, appeal, and repeat-abuse process.

## Before publication
- Keep every new submission private and pending review.
- Review age and consent evidence through a qualified verification process.
- Scan files for malware and prohibited material.
- Publish only after a trained moderator approves the submission.
- Maintain an auditable moderation and takedown record.

## Privacy
- Do not store raw identity documents in the application database.
- Store only verification-provider references and the minimum status information needed.
- Keep credentials, signed upload URLs, and storage keys out of source control.
- Restrict access to submissions and consent records by role.
- Define retention and deletion procedures before launch.

The API currently returns HTTP 503 for submissions by design. Do not enable uploads until the safeguards above are operational.
