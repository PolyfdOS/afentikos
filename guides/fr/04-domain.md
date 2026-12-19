# 04 - Ton nom de domaine

## Pourquoi c'est utile
Un domaine est l'adresse propre de ton site, comme tonnom.com. Il fait sérieux et se retient facilement. Sans lui, ton adresse ressemble à nom.vercel.app.

## Durée
Environ 30 minutes, plus un temps d'attente pour que internet se mette à jour (souvent quelques minutes, parfois jusqu'à un jour).

## Coût
Un domaine coûte de l'argent chaque année, et les prix changent selon le vendeur et la terminaison. Regarde le prix sur le site du registraire avant d'acheter. L'hébergement Vercel a sa propre page de prix : https://vercel.com/pricing

## Étapes

### A. Choisis .ma ou .com
- **.com** : marche dans le monde entier, facile à acheter en ligne, beaucoup de vendeurs.
- **.ma** : montre un site marocain, bien pour des utilisateurs marocains. Il peut demander des documents et un registraire précis. Vérifie les règles sur le site officiel du registre (le registre .ma est géré par l'ANRT) avant de choisir.
Si tes utilisateurs sont surtout au Maroc, un .ma peut donner confiance. Si tu veux vendre à l'étranger, un .com est plus simple.

### B. Achète-le chez un registraire
Un registraire est une entreprise qui vend des noms de domaine.
1. Choisis un registraire connu et lis les avis. Vérifie qu'il accepte ton moyen de paiement. Nous ne recommandons pas de registraire précis ici.
2. Cherche le nom voulu. Prends un nom court, sans tirets ni chiffres.
3. Paie pour un an. N'active le renouvellement automatique que si tu veux le garder.
4. Active la double authentification sur le compte du registraire.

### C. Ajoute-le dans Vercel
1. Dans Vercel, ouvre ton projet, puis Settings, puis Domains.
2. Tape ton domaine et clique sur Add.
3. Vercel affiche les enregistrements DNS dont tu as besoin (les réglages qui relient ton domaine à Vercel). Garde cette page ouverte.

### D. Ajoute les enregistrements DNS chez le registraire
1. Chez ton registraire, trouve les réglages DNS ou la zone DNS de ton domaine.
2. Crée les enregistrements exactement comme Vercel les montre : type, nom et valeur. Copie-colle.
3. Enregistre.
4. De retour dans Vercel, attends que le domaine apparaisse comme valide. Clique sur Refresh si besoin.

### E. Mets à jour la connexion
Dans Supabase, ouvre Authentication, puis URL Configuration, et ajoute ton nouveau domaine (voir le guide 02).

## C'est fini quand
Ton domaine ouvre ton application avec un cadenas (https) dans le navigateur.

## Ensuite, dis à ton IA :
`Mon domaine est ajouté dans Vercel et il marche. Mets à jour l'application et les Redirect URLs de Supabase pour utiliser mon nouveau domaine.`
