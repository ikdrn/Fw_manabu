using System.Net;
using System.Text;
using System.Text.Json;

var orders = new List<object>();
var listener = new HttpListener();
listener.Prefixes.Add("http://localhost:8080/");
listener.Start();

Console.WriteLine("C# vanilla API: http://localhost:8080/orders");

while (true)
{
    var ctx = await listener.GetContextAsync();
    if (ctx.Request.Url?.AbsolutePath == "/orders" && ctx.Request.HttpMethod == "GET")
    {
        var json = JsonSerializer.Serialize(orders);
        var bytes = Encoding.UTF8.GetBytes(json);
        ctx.Response.ContentType = "application/json";
        await ctx.Response.OutputStream.WriteAsync(bytes);
    }
    else
    {
        ctx.Response.StatusCode = 404;
    }
    ctx.Response.Close();
}
