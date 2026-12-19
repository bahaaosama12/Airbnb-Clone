# Use cases

Each use case handles one operation, such as creating a country or submitting a booking. Controllers receive HTTP requests, services delegate to the appropriate use case, and the use case applies the rules before returning a response.

## Creating a country

```mermaid
sequenceDiagram
    participant Client
    participant Controller as CountriesController
    participant Service as CountriesService
    participant UseCase as CreateCountryUsecase
    participant Repo as CountryRepository
    participant DB as MongoDB
    Client->>Controller: POST /countries
    Controller->>Service: create(body)
    Service->>UseCase: execute(body)
    UseCase->>Repo: findOne(name)
    Repo->>DB: Query country
    DB-->>Repo: Existing country or null
    Repo-->>UseCase: Result
    UseCase->>Repo: create(body)
    Repo->>DB: Save country
    DB-->>Repo: Saved document
    Repo-->>UseCase: Document
    UseCase-->>Service: Country response
    Service-->>Controller: Country response
    Controller-->>Client: HTTP response
```

Authentication and role guards run before the controller. The DTO validates the request body. The use case checks for an existing country before saving a new one.

The implementation is in [create-country.usecase.ts](../src/countries/use-cases/create-country.usecase.ts). Booking and unit workflows follow the same organization, with additional rules in their own use cases.
