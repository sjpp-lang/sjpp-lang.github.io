<html>
    <head>
        <title>SJP++</title>
    </head>
    <body>
        <h1>SJP++ Runner</h1>
        <textarea id="code"></textarea>
        <button onclick="run()">Execute!</button>
        <script type="module">
            import SJPP from "https://raw.githubusercontent.com/sjpp-lang/SJPP/refs/heads/main/src/index.js"
            async function run() {
                const cOde = document.getElementById("code").value
                const compiled = await SJPP.compile(cOde, {})
                eval(compiled)
            }
        </script>
    </body>
</html>