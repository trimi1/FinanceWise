SET IDENTITY_INSERT ue25_26_role ON;
INSERT INTO ue25_26_role (id_role, name) VALUES
(1, 'User'),
(2, 'Admin');
SET IDENTITY_INSERT ue25_26_role OFF;

SET IDENTITY_INSERT ue25_26_level ON;
INSERT INTO ue25_26_level (id_level, description) VALUES
(1,'TRACE')
(2,'INFO')
(3,'WARN')
(4,'ERROR')
SET IDENTITY_INSERT ue25_26_level OFF;

SET IDENTITY_INSERT ue25_26_currency ON;
INSERT INTO UE25_26_CURRENCY (id_currency, name) VALUES
(1, 'Euro'),
(2, 'Dollar américain'),
(3, 'Livre sterling'),
(4, 'Franc suisse'),
(5, 'Couronne suédoise'),
(6, 'Couronne norvégienne'),
(7, 'Couronne danoise'),
(8, 'Zloty polonais'),
(9, 'Forint hongrois'),
(10, 'Couronne tchèque'),
(11, 'Leu roumain'),
(12, 'Kuna croate'),
(13, 'Lev bulgare'),
(14, 'Lek albanais'),
(15, 'Denar macédonien'),
(16, 'Couronne islandaise'),
(17, 'Livre turque');
SET IDENTITY_INSERT ue25_26_currency OFF;

SET IDENTITY_INSERT ue25_26_permission ON;
INSERT INTO UE25_26_PERMISSION (id_permission, name, description) VALUES
(1, 'none', 'can''t do anything'),
(2, 'read', 'can read'),
(3, 'edit', 'can edit');
SET IDENTITY_INSERT ue25_26_permission OFF;



SET IDENTITY_INSERT ue25_26_user ON;
INSERT INTO ue25_26_user (id_user, first_name, last_name, email, password, code, id_role)VALUES
(1, 'Leutrim','Ahmetaj','l.ahmetaj@student.helmo.be', '$2a$10$rn9TlgqYI1dojWndiAP7geOZcnQlT5u2H8tRGQBWLJEg2.643zrmi', '82d6gX', 1),
(2, 'Alexandre','Maghe', 'alexandre.maghe@gmail.com', '$2a$10$gWucHiMTsrmP4upnIieYQOOwSLv89BA2XElzyx5macLgyB6fYd/9K', 'j65vY8', 1),
(3, 'Mirko','Manca', 'm.manca@student.helmo.be', '$2a$10$STGNHMKic9Xxv5ao0sObaOLhve7gE167OldzUFMaMK95bAwjClOmW', '8mj95e', 2),
(4, 'Root', 'Root' , 'r.root@gmail.com', '$2a$10$gWucHiMTsrmP4upnIieYQOOwSLv89BA2XElzyx5macLgyB6fYd/9K', '9mj96e', 1);
SET IDENTITY_INSERT ue25_26_user OFF;

SET IDENTITY_INSERT ue25_26_category ON;
INSERT INTO UE25_26_CATEGORY (id_category, name, maximum_amount, id_currency,id_user) VALUES
(1, 'Investissement', 0.0, 1, 1),
(2, 'Economie', 0.0, 1, 1),
(3, 'Investissement', 0.0, 1, 2),
(4, 'Economie', 0.0, 1, 2),
(5, 'Investissement', 0.0, 1, 3),
(6, 'Economie', 0.0, 1, 3),
(7, 'Investissement', 0.0, 1, 4),
(8, 'Economie', 0.0, 1, 4);
SET IDENTITY_INSERT ue25_26_category OFF;

SET IDENTITY_INSERT ue25_26_quizz ON;
INSERT INTO UE25_26_QUIZZ (id_quizz, title) VALUES
(1, 'Questionnaire global sur la finance'),
(2, 'Questionnaire global sur l''économie'),
(3, 'Questionnaire global sur l''investissement'),
(4, 'Questionnaire global sur la bourse');
SET IDENTITY_INSERT ue25_26_quizz OFF;

SET IDENTITY_INSERT ue25_26_ressourcequizz ON;
INSERT INTO UE25_26_RESSOURCEQUIZZ (id_ressource_quizz, question, id_quizz) VALUES
(1, 'Quel est le but principal d''un marché financier ?', 1),
(2, 'Qu''est-ce qu''un actif financier ?', 1),
(3, 'Qu''est-ce qu''un marché obligataire ?', 1),
(4, 'Qu''est-ce qu''un fonds d''investissement ?', 1),
(5, 'Qu''est-ce que l''inflation ?', 2),
(6, 'Qu''est-ce que le chômage ?', 2),
(7, 'Qu''est-ce que la balance commerciale ?', 2),
(8, 'Qu''est-ce que la politique monétaire ?', 2),
(9, 'Qu''est-ce qu''un dividende ?', 3),
(10, 'Qu''est-ce qu''un portefeuille d''actions ?', 3),
(11, 'Qu''est-ce qu''un fonds commun de placement ?', 3),
(12, 'Qu''est-ce qu''un rendement ?', 3),
(13, 'Qu''est-ce qu''une action ?', 4),
(14, 'Qu''est-ce qu''une obligation ?', 4),
(15, 'Qu''est-ce qu''un indice boursier ?', 4),
(16, 'Qu''est-ce qu''une IPO ?', 4);
SET IDENTITY_INSERT ue25_26_ressourcequizz OFF;

SET IDENTITY_INSERT ue25_26_quizz_answer ON;
INSERT INTO UE25_26_QUIZZ_ANSWER (id_quizz_answer, sentence, is_correct, id_ressource_quizz) VALUES
(1, 'Faciliter l''échange d''actifs financiers', 1, 1),
(2, 'Stocker des actifs financiers', 0, 1),
(3, 'Créer des actifs financiers', 0, 1),
(4, 'Détruire des actifs financiers', 0, 1),
(5, 'Un actif qui génère des revenus', 1, 2),
(6, 'Un actif qui ne génère pas de revenus', 0, 2),
(7, 'Un passif', 0, 2),
(8, 'Un bien immobilier', 0, 2),
(9, 'Un marché pour acheter et vendre des obligations', 1, 3),
(10, 'Un marché pour acheter et vendre des actions', 0, 3),
(11, 'Un marché pour acheter et vendre des devises', 0, 3),
(12, 'Un marché pour acheter et vendre des biens immobiliers', 0, 3),
(13, 'Un portefeuille d''actifs financiers géré par une société d''investissement', 1, 4),
(14, 'Un compte bancaire', 0, 4),
(15, 'Un type de prêt', 0, 4),
(16, 'Un type d''assurance', 0, 4),
(17, 'Une augmentation générale des prix', 1, 5),
(18, 'Une diminution générale des prix', 0, 5),
(19, 'Une stagnation des prix', 0, 5),
(20, 'Une déflation', 0, 5),
(21, 'Le nombre de personnes sans emploi', 1, 6),
(22, 'Le nombre de personnes employées', 0, 6),
(23, 'Le nombre de personnes en formation', 0, 6),
(24, 'Le nombre de personnes retraitées', 0, 6),
(25, 'La différence entre les exportations et les importations', 1, 7),
(26, 'La somme des exportations', 0, 7),
(27, 'La somme des importations', 0, 7),
(28, 'Le total des échanges commerciaux', 0, 7),
(29, 'Les actions de la banque centrale pour contrôler la monnaie', 1, 8),
(30, 'Les actions du gouvernement pour contrôler les dépenses', 0, 8),
(31, 'Les actions des entreprises pour fixer les prix', 0, 8),
(32, 'Les actions des consommateurs pour épargner', 0, 8),
(33, 'Une part des bénéfices versée aux actionnaires', 1, 9),
(34, 'Une part des bénéfices versée aux employés', 0, 9),
(35, 'Une part des bénéfices versée aux clients', 0, 9),
(36, 'Une part des bénéfices versée aux fournisseurs', 0, 9),
(37, 'Un ensemble d''actions détenues par un investisseur', 1, 10),
(38, 'Un ensemble d''obligations détenues par un investisseur', 0, 10),
(39, 'Un ensemble de devises détenues par un investisseur', 0, 10),
(40, 'Un ensemble de biens immobiliers détenus par un investisseur', 0, 10),
(41, 'Un fonds qui regroupe l''argent de plusieurs investisseurs', 1, 11),
(42, 'Un fonds qui regroupe l''argent d''un seul investisseur', 0, 11),
(43, 'Un fonds qui regroupe l''argent des banques', 0, 11),
(44, 'Un fonds qui regroupe l''argent des gouvernements', 0, 11),
(45, 'Le revenu généré par un investissement', 1, 12),
(46, 'Le coût d''un investissement', 0, 12),
(47, 'La valeur d''un investissement', 0, 12),
(48, 'Le risque d''un investissement', 0, 12),
(49, 'Une part de propriété dans une entreprise', 1, 13),
(50, 'Un prêt à une entreprise', 0, 13),
(51, 'Un contrat d''assurance', 0, 13),
(52, 'Un produit dérivé', 0, 13),
(53, 'Un titre de créance émis par une entreprise ou un gouvernement', 1, 14),
(54, 'Une part de propriété dans une entreprise', 0, 14),
(55, 'Un produit dérivé', 0, 14),
(56, 'Un contrat d''assurance', 0, 14),
(57, 'Un indicateur de la performance d''un groupe d''actions', 1, 15),
(58, 'Un indicateur de la performance d''une seule action', 0, 15),
(59, 'Un indicateur de la performance d''une obligation', 0, 15),
(60, 'Un indicateur de la performance d''un produit dérivé', 0, 15),
(61, 'Une offre publique initiale d''actions', 1, 16),
(62, 'Une offre publique initiale d''obligations', 0, 16),
(63, 'Une offre publique initiale de produits dérivés', 0, 16),
(64, 'Une offre publique initiale de contrats d''assurance', 0, 16);
SET IDENTITY_INSERT ue25_26_quizz_answer OFF;
