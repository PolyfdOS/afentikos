# 06 - Se faire payer

## Pourquoi c'est utile
Si ton MVP vend quelque chose, il faut un moyen de recevoir l'argent. Le bon choix dépend du fait que tu es au Maroc et que tu aies ou non une activité enregistrée.

## Durée
Voie manuelle : 1 heure. Autres voies : de quelques jours à quelques semaines, à cause de l'approbation du compte.

## Coût
Chaque prestataire a ses frais et les change. Lis la page de prix officielle du prestataire avant de choisir. Nous ne donnons aucun tarif ici.

## Étapes

### Voie 1 : le manuel d'abord (idéal pour un premier MVP)
Les clients paient par virement bancaire ou en espèces. Tu marques ensuite leur paiement.
1. Affiche un message clair dans l'application : comment payer et où envoyer la preuve.
2. Demande à ton IA une page admin simple où toi seul peux passer un utilisateur au plan payant.
3. Vérifie chaque paiement sur ton propre compte bancaire avant de changer le plan.
4. Garde une liste : qui a payé, quand et combien.
Cela te permet de tester si les gens veulent vraiment payer, sans passerelle de paiement.

### Voie 2 : marchand officiel (merchant of record)
Un "merchant of record" est une société qui vend ton produit en ton nom, gère les taxes et te reverse l'argent.
1. Candidat : Paddle (https://www.paddle.com). Vérifie sur le site officiel, aujourd'hui, si les vendeurs et les versements au Maroc sont pris en charge. La page de Paddle dit qu'il travaille avec des éditeurs de logiciels dans le monde entier, sauf les pays de sa liste de pays non pris en charge, et qu'il peut demander des informations en plus. Contacte leur support pour confirmer le cas du Maroc.
2. Lemon Squeezy : sa propre documentation indique actuellement qu'il n'accepte plus de nouvelles inscriptions et qu'il fermera le 31 mars 2027. Ne commence pas avec lui. Regarde son site officiel pour les dernières nouvelles.
3. Lis leurs règles sur ce que tu peux vendre et les documents demandés.
4. Ne suppose rien. Si le site officiel ne confirme pas le Maroc, pose la question par écrit à leur support et garde la réponse.

### Voie 3 : solutions locales marocaines
- Une passerelle de paiement par carte via une banque, par exemple CMI.
- Des plateformes comme YouCan Pay.
Elles demandent en général une activité enregistrée (voir le guide 07), un compte bancaire et des papiers. Contacte-les ou consulte leurs sites officiels pour connaître les étapes, les délais et les coûts.

### Mode test avant le réel
Tout prestataire sérieux a un mode test avec de fausses cartes.
1. Demande à ton IA de construire d'abord avec les clés de test.
2. Fais un faux paiement et vérifie que le plan change dans ton application.
3. Seulement ensuite, avec l'accord du prestataire, passe aux clés réelles.
4. Les clés vont seulement dans .env.local et Vercel, jamais dans le chat.

## C'est fini quand
Tu réussis un paiement de test (ou un paiement manuel) et tu vois le plan de l'utilisateur changer dans ton application.

## Ensuite, dis à ton IA :
`J'ai choisi la voie de paiement [manuel / marchand officiel / locale]. Construis-la en mode test seulement, et dis-moi quels noms de secrets mettre dans .env.local.`
