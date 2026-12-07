FROM node:24-bookworm-slim AS frontend
WORKDIR /app
COPY front/package*.json ./
RUN npm ci --no-audit --no-fund
COPY front/ ./
RUN npm run build

FROM maven:3.9-eclipse-temurin-17 AS backend
WORKDIR /app
COPY back/ecommerce-pedidos-naver/pom.xml ./
COPY back/ecommerce-pedidos-naver/src/ ./src/
COPY --from=frontend /app/dist/ ./src/main/resources/static/
RUN mvn -B -ntp package

FROM eclipse-temurin:17-jre
WORKDIR /app
COPY --from=backend /app/target/ecommerce-pedidos-naver-*.jar app.jar
ENV BIND_ADDRESS=0.0.0.0 PORT=18081
EXPOSE 18081
ENTRYPOINT ["java", "-jar", "app.jar"]
