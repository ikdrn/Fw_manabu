use actix_web::{get, App, HttpResponse, HttpServer, Responder};

#[get("/events")]
async fn events() -> impl Responder {
    HttpResponse::Ok().json(vec!["ok"])
}

#[actix_web::main]
async fn main() -> std::io::Result<()> {
    HttpServer::new(|| App::new().service(events))
        .bind(("127.0.0.1", 8087))?
        .run()
        .await
}
