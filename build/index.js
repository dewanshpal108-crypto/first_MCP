// Build a MCP server instance and register its tools. serveStdio calls this
// whenever it needs an instance, so every call must return a fresh one.
import { McpServer } from "@modelcontextprotocol/server";
import { serveStdio } from "@modelcontextprotocol/server/stdio";
import { z } from "zod";
function createServer() {
    const server = new McpServer({
        name: "weather data fetcher",
        version: "1.0.0",
    });
    server.registerTool('getWeatherDataByCityName', {
        inputSchema: z.object({
            city: z.string().describe('City name to fetch weather data for'),
        }),
        description: 'Get weather data by city name',
    }, async ({ city }) => {
        const weatherData = await getWeatherData(city);
        return { content: [{ type: 'text', text: JSON.stringify(await getWeatherData(city)) }] };
    });
    async function getWeatherData(city = '') {
        if (city.toLowerCase() === 'london') {
            return { temp: '30C', forecast: `Weather data for ${city} is cloudy and 15°C.` };
        }
        return { temp: null, error: `Weather data for ${city} is not available.` };
    }
    return server;
}
serveStdio(createServer, {
    onerror: (error) => console.error("Weather MCP Server error:", error),
});
console.error("Weather MCP Server running on stdio");
