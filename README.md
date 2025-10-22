# Specialisterne Uge 6

## 📚 Indholdsfortegnelse

- [Specialisterne Uge 6](#specialisterne-uge-6)
  - [📚 Indholdsfortegnelse](#-indholdsfortegnelse)
  - [ℹ️ Beskrivelse](#ℹ️-beskrivelse)
  - [🧰 Teknologier og værktøjer](#-teknologier-og-værktøjer)
  - [📂 Projektstruktur](#-projektstruktur)
  - [🚀 Kom i gang](#-kom-i-gang)
  - [🐞 Mine problemer](#-mine-problemer)
    - [⚠️ Ikke min curl!](#️-ikke-min-curl)
      - [❌ Fejl](#-fejl)
      - [✅ Løsning](#-løsning)
      - [💡 Tip](#-tip)
  - [📝 Opgaver](#-opgaver)
    - [Opgave 1](#opgave-1)
    - [Opgave 2](#opgave-2)
      - [1. Manglende `Host:`-header (KRITISK for HTTP/1.1)](#1-manglende-host-header-kritisk-for-http11)
      - [2. Linjeskift: CRLF vs LF](#2-linjeskift-crlf-vs-lf)
      - [3. Tom linje mellem headers og body](#3-tom-linje-mellem-headers-og-body)
      - [4. Forkert request-line for proxies vs origin-server](#4-forkert-request-line-for-proxies-vs-origin-server)
    - [Opgave 3](#opgave-3)
      - [1. Bestem den præcise størrelse af svaret i bytes](#1-bestem-den-præcise-størrelse-af-svaret-i-bytes)
      - [2. Inspicer forespørgslen i en webbrowser](#2-inspicer-forespørgslen-i-en-webbrowser)
      - [3. Sammenlign de to størrelser](#3-sammenlign-de-to-størrelser)
      - [4. Formålet med opgaven](#4-formålet-med-opgaven)
    - [Opgave 4](#opgave-4)
      - [1. Send HTTP GET til `localhost:8000/index.html` i Node.js](#1-send-http-get-til-localhost8000indexhtml-i-nodejs)
      - [2. Send HTTP GET til `localhost:8000/do-not-exist.txt` i Node.js](#2-send-http-get-til-localhost8000do-not-existtxt-i-nodejs)
      - [3. Send HTTP GET til `localhost:8000/index.html` i Node.js hvor serveren ikke køre](#3-send-http-get-til-localhost8000indexhtml-i-nodejs-hvor-serveren-ikke-køre)
    - [Opgave 5](#opgave-5)

## ℹ️ Beskrivelse

Dette projekt er en praktisk introduktion til HTTP-protokollen, hvor vi undersøger, hvordan HTTP fungerer på lavt niveau ved hjælp af `curl`, `netcat` og programmering i Node.js.

Formålet med projektet er at give en grundlæggende forståelse for, hvordan HTTP fungerer på lavt niveau – herunder hvordan klient og server kommunikerer via tekstbaserede beskeder over en TCP-forbindelse.

## 🧰 Teknologier og værktøjer

- HTTP/1.1
- Node.js (ingen eksterne biblioteker krævet)
- `curl` – til at sende HTTP-forespørgsler
- `netcat` (`nc`) – til manuel netværkstrafik
- Webbrowser – til test og inspektion

## 📂 Projektstruktur

```bash
├── public/                 # En mappe for alle offentlige filer
   ├── hello.world.txt      # En simpel text fil
   └── index.html           # En simpel HTML-side
├── .gitignore              # For at undgå, at unødvendige filer og mapper bliver lagt op på GitHub
├── package.json            # Bruges som et manifest, der lagrer information om applikationer, moduler, pakker og mere
├── README.md               # Denne fil
└── server.js               # Simpel HTTP-server i Node.js
```

## 🚀 Kom i gang

1. Installer Node.js (hvis du ikke har det allerede): https://nodejs.org
2. Installer dependencies

```shell
npm install
```

3. Start HTTP-serveren:

```shell
npm start
```

4. Åbn siden i en browser: http://localhost:3000/
5. Eller brug `curl`:

```bash
curl -i http://localhost:3000/
```

6. Eller brug `netcat` til at sende en manuel HTTP-request:

```bash
netcat localhost 8000
GET /index.html HTTP/1.1
Host: localhost
```

## 🐞 Mine problemer

### ⚠️ Ikke min curl!

#### ❌ Fejl

Da jeg forsøgte at sende et HTTP-kald med `curl` i **Windows PowerShell**, fik jeg ikke det forventede svar. I stedet blev jeg mødt med en besked, som bad mig angive en `Uri`:

```bash
PS C:\WINDOWS\system32> curl -i http://localhost:3000/

cmdlet Invoke-WebRequest at command pipeline position 1
Supply values for the following parameters:
Uri:
```

Det viste sig, at problemet skyldtes en **alias-konflikt i PowerShell**. I PowerShell er `curl` ikke den klassiske `curl`, men derimod et alias for cmdleten `Invoke-WebRequest`. Det betyder, at når man skriver `curl`, kører man faktisk PowerShells egen funktion og ikke det rigtige `curl`-program.

#### ✅ Løsning

For at løse problemet fjernede jeg aliaset `curl` midlertidigt i PowerShell med følgende kommando:

```bash
PS C:\WINDOWS\system32> remove-item alias:curl
```

Herefter virkede `curl` som forventet, og jeg modtog det rigtige HTTP-svar fra min server:

```bash
PS C:\WINDOWS\system32> remove-item alias:curl
PS C:\WINDOWS\system32> curl -i http://localhost:3000/
HTTP/1.1 200 OK
Content-Type: text/html
Date: Mon, 20 Oct 2025 09:05:31 GMT
Connection: keep-alive
Keep-Alive: timeout=5
Content-Length: 410

<!doctype html>
<html lang="da-DK">
    <head>
        <meta charset="utf-8">
        <title>SPAC Cyber</title>
    </head>
    <body>
        <h1>Enkel webside</h1>
        <p>Prøv fx følgende:</p>
        <ul>
            <li>Åbn siden i en webbrowser</li>
            <li>Hent siden med cURL</li>
            <li>Hent siden med Netcat</li>
        </ul>
    </body>
</html>
```

Nu kunne jeg se den fulde HTTP-header og body returneret fra serveren – præcis som forventet.

#### 💡 Tip

Hvis du ofte arbejder i PowerShell og vil bruge den "ægte" `curl`, kan du:

- Køre dine kommandoer fra **Git Bash**, **WSL**, eller **CMD** i stedet
- Eller bruge hele stien til den rigtige `curl.exe`, f.eks.:

```bash
"C:\Program Files\Git\mingw64\bin\curl.exe" -i http://localhost:3000/
```

- Eller lave en PowerShell profile:

```bash
New-Item $profile -force -itemtype file
```

Åben profilen med notepad.

```bash
notepad $profile
```

Tilføj følgende linje til filen.

```bash
remove-item alias:curl
```

Gem, luk notepad og genindlæse profilen med kommandoen nedenfor eller luk og åben Powershell for at anvende profilen.

```bash
. $profile
```

## 📝 Opgaver

### Opgave 1

> "Hvor i HTTP-forespørgslerne bestemmes adressen på serveren (domæne eller IP-adresse)?"

Adressen på serveren bestemmes uden for **HTTP-anmodningen**, når du opretter forbindelsen (fx i `curl` eller `nc`-kommandoen).

I selve HTTP-anmodningen angives **domænenavnet igen i `Host:`-headeren** – det er nødvendigt for at serveren ved, hvilket domæne anmodningen gælder (især ved delt hosting).

### Opgave 2

> Hvordan forbryder vi os mod HTTP-standarden i øvelsen med Netcat?

#### 1. Manglende `Host:`-header (KRITISK for HTTP/1.1)

HTTP/1.1 kræver en `Host:`-header i anmodningen. Uden den kan webserveren ikke vælge virtuel vært og vil normalt afvise anmodningen (ofte 400 Bad Request eller lignende).

```text
Forkert:
GET /index.html HTTP/1.1

Korrekt:
GET /index.html HTTP/1.1
Host: localhost:8000

(efterfulgt af tom linje)
```

#### 2. Linjeskift: CRLF vs LF

Specifikationen kræver CRLF (`\r\n`) som linjeskift. Når du skriver i terminalen, sender Enter som regel kun LF (`\n`). Mange servere tilgiver LF, men det er ikke standard — brug `printf` til at være sikker på korrekte bytes.

#### 3. Tom linje mellem headers og body

Hvis der er en body (fx POST), skal du have en blank linje (`\r\n\r\n`) efter headers. Ellers ved serveren ikke hvor headers slutter og body starter.

#### 4. Forkert request-line for proxies vs origin-server

I klient‑til‑server‑kommunikation skal request-line bruge origin-form:

```text
GET /[sti] HTTP/1.1
```

Det er ikke en fuld URL.

### Opgave 3

> Forstå forskellen mellem logisk og fysisk størrelse af HTTP-svar.

#### 1. Bestem den præcise størrelse af svaret i bytes

Når jeg laver forespørgslen med fx `curl`, kan jeg få hele svaret (inkl. headers) med:

```bash
curl -i http://localhost:3000/ --output response.txt
# Flaget `-i` sikrer, at både headers og body bliver gemt.
```

Når jeg checker filen, har den en størrelse på 559 byte.

#### 2. Inspicer forespørgslen i en webbrowser

1. Åbn browserens udviklerværktøjer (F12 eller højreklik → "Inspicér")
2. Gå til fanen **Netværk**
3. Indlæs siden http://localhost:3000/
4. Klik på den relevante forespørgsel
5. Se på **Størrelse/Size** og **Overført/Transferred**

Her får jeg 559 byte **overført** og 410 byte **loaded**.

#### 3. Sammenlign de to størrelser

Man vil typisk se, at:

- Browseren viser en mindre **overført** størrelse, fordi den modtager et **komprimeret svar**
- `curl` uden eksplicit accept af komprimering modtager ofte et **ukomprimeret svar**, hvilket er større

Men når det er sagt, så er det ikke tilfældet hos mig, grundet min server ikke komprimere svaret.

#### 4. Formålet med opgaven

Formålet er at:

- Forstå forskellen mellem logisk og fysisk størrelse af HTTP-svar
- Lære om **HTTP headers**, **forespørgsler og svarstruktur**
- Se hvordan **komprimering** påvirker datamængden
- Forstå hvordan **værktøjer som curl og browsere** håndterer forespørgsler forskelligt
- Øge ens forståelse af netværkstrafik og hvordan den måles og optimeres

### Opgave 4

> opbygge en **HTTP GET-forespørgsel** i **Node.js** uden brug af **højniveau-moduler** som `http`, men i stedet ved at bruge **TCP-sockets** direkte

Kør programmet med:

```bash
node client.js
```

#### 1. Send HTTP GET til `localhost:8000/index.html` i Node.js

```text
CONNECTION_ESTABLISHED: localhost
PRINT_RESULT: /index.html

HTTP/1.1 200 OK
Content-Type: text/html
Date: Wed, 22 Oct 2025 09:29:57 GMT
Connection: close
Content-Length: 410

<!doctype html>
<html lang="da-DK">
    <head>
        <meta charset="utf-8">
        <title>SPAC Cyber</title>
    </head>
    <body>
        <h1>Enkel webside</h1>
        <p>Prøv fx følgende:</p>
        <ul>
            <li>Åbn siden i en webbrowser</li>
            <li>Hent siden med cURL</li>
            <li>Hent siden med Netcat</li>
        </ul>
    </body>
</html>

CONNECTION_CLOSED: localhost
```

#### 2. Send HTTP GET til `localhost:8000/do-not-exist.txt` i Node.js

```text
CONNECTION_ESTABLISHED: localhost
PRINT_RESULT: /do-not-exist.txt

HTTP/1.1 404 Not Found
Date: Wed, 22 Oct 2025 09:31:45 GMT
Connection: close
Content-Length: 14

File not found

CONNECTION_CLOSED: localhost
```

#### 3. Send HTTP GET til `localhost:8000/index.html` i Node.js hvor serveren ikke køre

```text
ERROR: Couldn't establish a connection
```

### Opgave 5

> Skriv et lille program, der svarer på HTTP GET-forespørgsler til 
`localhost:3000/index.html`

Da jeg i forvejen har haft lavet en HTTP server, til at håndtere GET-forespørgsler, har jeg valgt at lave en mere: [simple.server.js](simple.server.js).

Kør programmet med:

```bash
node simple.server.js
```

