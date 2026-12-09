# Atlético Pass — Landing Page Billetterie & Marketing 4P

Site one-page statique présentant **Atlético Pass**, l'application de billetterie officielle du club **Atlético** (concours fidélité mensuels, giveaways signés par les joueurs et tombolas solidaires finançant la formation culinaire de personnes sans-abri au restaurant officiel **La Table Atlético**).

## Structure du projet

```text
atletico_billetterie/
├── index.html                  # Landing one-page complète (HTML5)
├── vercel.json                 # Configuration Vercel (cleanUrls + headers)
├── README.md                   # Guide de lancement et déploiement
└── assets/
    ├── css/style.css           # Design system Atlético & responsive
    ├── js/main.js              # Mockup interactif, simulateur fidélité, lightbox pub, FAQ
    └── img/
        ├── logo-atletico.svg   # Écusson vectoriel HD (36x36 dans la navbar)
        ├── pub-atletico.png    # Visuel de la campagne publicitaire
        └── restaurant-solidaire.png # Visuel de La Table Atlético
```

## Prévisualisation locale

Ouvrir directement `index.html` dans un navigateur ou lancer un serveur HTTP local :

```bash
cd /home/chibrax/Documents/web5/atletico_billetterie
python3 -m http.server 8080
# Puis ouvrir http://localhost:8080
```

## Déploiement sur Vercel (en 1 commande)

Option 1 — Via Vercel CLI :
```bash
cd /home/chibrax/Documents/web5/atletico_billetterie
npx vercel --prod
```

Option 2 — Via l'interface web Vercel :
1. Pousser le dossier sur un dépôt GitHub.
2. Importer le dépôt sur [vercel.com/new](https://vercel.com/new) (Framework Preset : `Other`, aucune commande de build requise).
3. Cliquer sur **Deploy**.

## Dépôt Poési

Le projet étant 100 % statique sans dépendances backend, vous pouvez simplement compresser le dossier `atletico_billetterie` en `.zip` pour le dépôt Poési tout en présentant la version en ligne sur Vercel en cours.
