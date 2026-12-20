# Engineering labs | Security, reliability and data integrity

Three reproducible experiments from my engineering coursework. Each section links to the source you can inspect here and a full project archive. The checks below run locally without a database server, cloud account or mobile device.

## 1. When should a file monitor escalate an alert?

In our JavaFX team project, a decoy change raises a high alert. Five distinct ordinary file changes in the same 60-second window raise it to critical. A file edited repeatedly should still count once. The test passes explicit timestamps to the rule, so the boundary is reproducible.

[Detection rule](DetectionRegle.java) · [Test cases](RuleCheck.java) · [Complete JavaFX project](ransomwatch.zip)

```sh
javac -encoding UTF-8 -d out NiveauAlerte.java DetectionRegle.java RuleCheck.java
java -ea -cp out RuleCheck
```

Use JDK 21 or newer. This is a detection exercise. It cannot restore files or establish what caused an edit.

## 2. Will an app update lose old orders?

The Expo app adds optional coordinates to SQLite orders. A missing latitude and zero latitude mean different things. The test opens fresh, legacy and partially upgraded tables, then checks ordering, deletion and preservation of previous records.

[Storage module](database.js) · [Tests](qa.mjs) · [Complete mobile project](emsi-mobile-catalogue.zip)

```sh
node --test qa.mjs
```

Use Node 24 or newer. This harness substitutes an in-memory SQLite connection for the Expo device adapter. The demo accounts are synthetic.

## 3. What if a logistics hub goes offline?

A synthetic network of 20 warehouses and 10 hubs lets me test failures without changing the live graph. For one sample route, closing P00 changes the fastest journey from two to five hours. The cheapest route already avoids that hub.

[Algorithms](calcul.py) · [Tests](test_routes.py) · [Complete MongoDB and Neo4j project](logistics-resilience.zip)

```sh
python -m unittest -v test_routes
```

The Python test compares Dijkstra and Floyd-Warshall over 101 cost weights with and without an outage. It also checks disconnection and rerouting. Traffic and capacity are outside the model.
