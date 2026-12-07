# Secure cartoon and animation publishing

The creator publishing route is a setup screen only. The `POST /api/uploads` endpoint returns HTTP 503 until the platform has secure publishing prerequisites.

## Required before enabling uploads

1. **Authentication:** every upload request must belong to a signed-in creator account. Never trust a creator ID supplied by the browser.
2. **Private object storage:** use a private bucket, not a public GitHub repository or public bucket.
3. **Short-lived upload authorization:** issue signed upload URLs only after checking the creator session, file size, and allowed media type.
4. **Validation:** allow only the intended video formats, enforce upload size and duration limits, and verify the actual file signature rather than trusting its filename.
5. **Processing:** scan files, transcode safely, and generate thumbnails in an isolated processing service.
6. **Playback:** deliver approved videos through expiring or access-controlled playback URLs.
7. **Moderation and rights:** provide creator rights confirmation, reporting, copyright takedowns, and an admin review queue.
8. **Operations:** configure rate limits, audit logs, backups, retention, and incident response.

## Suggested storage configuration

Use an S3-compatible private object store. Configure these server-only environment variables in the deployment provider:

- `MEDIA_STORAGE_ENDPOINT`
- `MEDIA_STORAGE_BUCKET`
- `MEDIA_STORAGE_ACCESS_KEY_ID`
- `MEDIA_STORAGE_SECRET_ACCESS_KEY`

Do not expose these values with a `NEXT_PUBLIC_` prefix. Do not commit them to GitHub. Storage credentials alone do not enable publishing: authenticated creator sessions and the rest of the controls above are also required.
