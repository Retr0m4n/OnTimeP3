Vigtige noter!

Backend:
1. Forbind til SQL!
    I resources/application.properties som ser således ud:
    spring.application.name=OnTime_Backend
    spring.datasource.url=jdbc:postgresql://localhost:5432/(Skriv database navn her!)
    spring.datasource.username=(skriv username for postgreSQL, default er postgres)
    spring.datasource.password=(skriv dit password til postgreSQL)

    spring.datasource.driver-class-name=org.postgresql.Driver


Frontend:
1. Skriv "npm install" i terminalen - inde i intelliJ 
