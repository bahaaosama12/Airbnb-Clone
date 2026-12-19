## High Level Design For Any 3rd Party Service (Storage, Notification, real-time database, etc.)

```mermaid
flowchart TD
  Controller["Controller<br/>Unit, User, Auth, Unit Type"] --> UploadFilesService["UploadFilesService<br/>Public API for the app"]

  UploadFilesService --> UploadSingle["UploadSingleFileUseCase"]
  UploadFilesService --> UploadMultiple["UploadMultipleFilesUseCase"]
  UploadFilesService --> DeleteByUrl["DeleteFileByUrlUseCase"]

  UploadMultiple --> UploadSingle
  UploadMultiple --> DeleteByUrl

  UploadSingle --> S3Storage["S3FileStorageService<br/>S3 / MinIO implementation"]
  DeleteByUrl --> S3Storage

  S3Storage --> Storage["S3-compatible storage<br/>MinIO in development<br/>AWS S3 in production"]
```

The controller does not talk to S3 directly. It calls `UploadFilesService`.

`UploadFilesService` does not contain upload logic. It delegates to use cases.

The use cases do not know the low-level AWS SDK details. They call `S3FileStorageService`.

This separation makes the module easier to change later. For example, if you add Cloudinary, you can add a new storage provider without changing the controllers.