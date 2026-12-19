# Repositories

Repositories provide a consistent place for MongoDB operations. A module's repository uses the shared `BaseRepository` and its own Mongoose model. Use cases call the repository when they need to read or write data.

## Data access

```mermaid
flowchart LR
    UC[Country use case] --> CR[CountryRepository]
    CR --> BR[BaseRepository]
    BR --> M[Mongoose model]
    M --> DB[(MongoDB)]
```

`BaseRepository` provides operations such as `create`, `findOne`, updates, and pagination. Module repositories supply the relevant model and can add module-specific queries when needed.

## Reading and writing results

`findOne` currently requests a lean result from Mongoose. That result is a plain object. `create` returns a hydrated document, which supports methods such as `toObject()`. Use cases should account for the actual result when mapping it to a response DTO.

For a concrete example, see [CountryRepository](../src/countries/repository/country.repository.ts) and [BaseRepository](../src/common/data-access/base-repository.ts). Pagination returns the data together with its count and page information.
