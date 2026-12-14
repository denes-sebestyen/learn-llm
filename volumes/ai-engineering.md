# III. AI-alapú rendszerek fejlesztése

> **Tervezet:** a kötet tanulási céljai és moduljai még szakmai review előtt állnak.

Ez a kötet szoftverfejlesztőknek szól, akik LLM-eket integrálnának alkalmazásokba. Nem a modellek nulláról történő betanítása a fő cél, hanem a megbízható, ellenőrizhető rendszerek tervezése.

## Tervezett modulok

1. **Architektúra és felelősségi határok** — Modell, host, alkalmazás, determinisztikus üzleti logika.
2. **Modell API-k** — Üzenetek, kontextus, tokenek, streaming, késleltetés és költség.
3. **Strukturált kimenet és tool calling** — Sémák, validáció, hibák és újrapróbálkozás.
4. **Információ-visszakeresés és RAG** — Keresés, embeddingek, relevancia, források és frissesség.
5. **MCP alapok** — Host, client, server, tools, resources, prompts és képességek.
6. **MCP eszközök tervezése** — Dinamikus értékek, függő paraméterek, hibajelzés, remediation és elicitation.
7. **MCP Apps és felhasználói felületek** — Interakció, állapot, képességfelismerés és fallback.
8. **Saját ügynökök** — Tool loop, tervezés, workflow, leállási feltételek és emberi jóváhagyás.
9. **Memória és állapot** — Beszélgetési kontextus, tartós adatok, izoláció és törlés.
10. **Tesztelés és evaluation** — Determinisztikus egységtesztek, szcenáriók, ismételt modellfuttatások és regresszió.
11. **Biztonság** — Prompt injection, jogosultságok, autentikáció, adatkezelés és külső műveletek.
12. **Üzemeltetés** — Observability, költségkeretek, rate limit, modellváltás és lokális modellek.

## Mintagyakorlat

Egy eszköz olyan azonosítót vár, amelyet egy másik eszköz ad vissza. A tanuló tervezze meg a szerződést, a hibaválaszt és a helyreállítási folyamatot. Próbálja ki hiányzó, érvénytelen és időközben elavult azonosítóval is. Az üzleti validáció ne az LLM jóindulatától függjön.

## Tervezett esettanulmány

A learn-llm saját adaptív felmérőrendszere: szcenáriógenerátor, beszélgetési modell és evaluator elkülönítése, reprodukálható kalibrációs esetek, értékelési bizonytalanság és tanulási útvonal ajánlása. A meglévő assessment specifikáció kiindulópont, nem kész implementáció.

## Amit érdemes megjegyezni

Nem minden döntést érdemes az LLM-re bízni. A jogosultságokat, invariánsokat és kritikus műveleteket az alkalmazásnak kell kikényszerítenie.
