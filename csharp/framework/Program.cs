var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

var orders = new List<object>();

app.MapGet("/orders", () => orders);
app.MapPost("/orders", (OrderRequest req) =>
{
    var order = new { id = orders.Count + 1, name = req.Name };
    orders.Add(order);
    return Results.Created("/orders", order);
});

app.Run("http://localhost:8081");

record OrderRequest(string Name);
