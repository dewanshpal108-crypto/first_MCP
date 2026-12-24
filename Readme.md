# MCP Architecture

MCP : Standard way of Effeciently adding tools , prompts , resources into AI APPs(LLM)

MCP HOST , CLIENT , SERVER

for each SERVER there would be a CLIENT , a HOST can have multiple MCP SERVER therfore a HOST can have multiple clients

## there are two layers in which MCP concept:

1.Data Layer(inner layer) :  Defines the JSON-RPC based protocol for client-server communication, including capability and version discovery, and core primitives, such as tools, resources, prompts and notifications.

2.Transport Layer(Outer Layer): Defines the communication mechanisms and channels that enable data exchange between clients and servers , there are two types of MCP server local(code is in your machine(stdio)) and remote(code is stored somewhere cloud(SSE service))

MCP is stateless protocol

## MCP defines three core primitives that servers can expose:

1.Tools: Executable functions that AI applications can invoke to perform actions (e.g., file operations, API calls, database queries)

2.Resources: Data sources that provide contextual information to AI applications (e.g., file contents, database records, API responses)

3.Prompts: Reusable templates that help structure interactions with language models (e.g., system prompts, few-shot examples)

# Steps to add the MCP Server in VScode

1. Ctrl+shift+P
2. Search "Open Customizations"
3. Select to "MCP Servers" section
4. Under User specific MCP Click on + button
5. Enter the Command "npx tsx src/index.ts"
6. Enter the Session_ID of the MCP server
7. Configuration 
        ```typescript

            {
                "mcpServers": {
                    "my-mcp-server-id": {
                    "tools": [
                        "*"
                    ],
                    "type": "stdio",
                    "command": "npx",
                    "args": [
                        "tsx",
                        "C:\\Users\\projects\\.."//path of index.ts file
                    ]
                    }
                }
                }


        ```

Now Search in your chat about Temp this MCP Server will be called


