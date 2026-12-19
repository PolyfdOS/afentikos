# 05 - Envoyer des e-mails avec Resend

## Pourquoi c'est utile
Ton application peut avoir besoin d'envoyer des e-mails : message de bienvenue, lien de connexion, reçu. Resend est un service qui les envoie pour toi.

## Durée
Environ 30 minutes, plus l'attente de la vérification du domaine.

## Coût
Une offre gratuite existe. Regarde https://resend.com/pricing pour ses limites.

## Étapes

### A. Crée le compte
1. Va sur https://resend.com et inscris-toi (e-mail ou GitHub).
2. Confirme ton e-mail.

### B. Crée une clé API
Une clé API est un mot de passe secret qui permet à ton application d'envoyer des e-mails.
1. Dans le tableau de bord Resend, ouvre API Keys.
2. Clique sur Create API Key. Donne-lui un nom comme "mon-app". Choisis la permission d'envoi seulement, si elle est proposée.
3. Copie la clé quand elle s'affiche. Elle n'apparaît qu'une seule fois.
4. Colle-la dans ton fichier .env.local, à côté du nom préparé par ton IA. Enregistre.
5. Ajoute-la aussi comme variable d'environnement dans Vercel (Settings du projet, puis Environment Variables). Puis redéploie.
6. Ne colle jamais la clé dans un chat. Si tu l'as fait par erreur, crée une nouvelle clé dans Resend, mets à jour .env.local et Vercel, puis supprime l'ancienne.

### C. Vérifie ton domaine
Pour envoyer depuis toi@tondomaine.com, Resend doit vérifier que le domaine est à toi.
1. Dans Resend, ouvre Domains et clique sur Add Domain.
2. Entre ton domaine ou un sous-domaine comme updates.tondomaine.com (un sous-domaine est recommandé). Choisis la région la plus proche de tes utilisateurs.
3. Ouvre l'onglet Records. Resend affiche des enregistrements DNS.
4. Ajoute-les chez ton registraire, exactement comme affichés (voir le guide 04). Si tu utilises Cloudflare, désactive le nuage orange (proxy) sur ces enregistrements.
5. Attends que le statut passe à vérifié. C'est souvent moins de 15 minutes, mais cela peut durer jusqu'à 72 heures. Si ce n'est pas vérifié après 72 heures, clique sur Restart verification.

## C'est fini quand
Ton domaine est vérifié dans Resend, et un e-mail de test envoyé par ton application arrive dans ta boîte (regarde aussi les spams).

## Ensuite, dis à ton IA :
`Ma clé Resend est dans .env.local et Vercel, et mon domaine est vérifié. Ajoute un e-mail de test dans l'application et dis-moi comment le déclencher.`
