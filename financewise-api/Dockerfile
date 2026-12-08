FROM openjdk:17-jdk-alpine AS build

RUN apk add --no-cache findutils

WORKDIR /app

COPY ./api .

RUN chmod +x ./gradlew

RUN ./gradlew clean build

FROM openjdk:17-jdk-alpine

WORKDIR /app

COPY --from=build /app/build/libs/*.jar app.jar

EXPOSE 8443

ENTRYPOINT ["java", "-jar", "app.jar"]