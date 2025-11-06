/* eslint-disable @next/next/no-html-link-for-pages */
"use client";

import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useEffect } from "react";

const fadeInVariants = {
  visible: { opacity: 1, transition: { duration: 0.6, delay: 0.5 } },
  hidden: { opacity: 0 },
};

// Helper function to handle route paths with basePath
const getRoutePath = (route: string) => {
  const basePath = process.env.NODE_ENV === 'production' ? '/app2test' : '';
  return `${basePath}${route}`;
};

export default function MentionsLegales() {
  const control = useAnimation();
  const [ref, inView] = useInView({ triggerOnce: true });

  useEffect(() => {
    if (inView) {
      control.start("visible");
    }
  }, [control, inView]);

  useEffect(() => {
    // Set body background to white for this page
    document.body.style.backgroundColor = '#ffffff';
    
    // Cleanup: restore original background when component unmounts
    return () => {
      document.body.style.backgroundColor = '#fcb040';
    };
  }, []);

  return (
    <div className="font-prompt bg-white min-h-screen w-full flex-1">
      {/* Navigation */}
      <motion.nav
        ref={ref}
        variants={fadeInVariants}
        initial="hidden"
        animate={control}
        className="flex items-center justify-between p-8 md:px-8 sm:justify-center"
        aria-label="Global"
      >
        <a href={getRoutePath("/")} className="mt-1.5 pl-1.5">
          <span className="sr-only">Un Stage Et Après</span>
          <img className="h-24 w-auto" src="/useaColor.svg" alt="USEA Logo" />
        </a>
      </motion.nav>

      {/* Content */}
      <motion.div
        ref={ref}
        variants={fadeInVariants}
        initial="hidden"
        animate={control}
        className="md:mb-[4%] md:mx-[10%] sm:mx-2 sm:mb-4"
      >
          <h1 className="text-useabl font-bold md:text-[3.5vw] lg:text-left sm:text-center sm:text-[10vw]">
            Mentions Légales
          </h1>
          <p className="text-useabl font-light md:text-[1vw] pt-[4%]">
            Nous vous remercions de votre visite sur le site{" "}
            <a
              className="font-bold hover:text-useayl"
              href="https://www.unstageetapres.fr"
            >
              www.unstageetapres.fr
            </a>{" "}
            <br />
            Vous trouverez ci-dessous notre politique en matière de traitement
            de données personnelles. <br />
            Nous vous engageons vivement à la lire, en visitant ce site vous
            acceptez les pratiques que nous détaillons <br />
            et vous adhérez aux termes et conditions énoncées ci après.
            <br />
            Le site{" "}
            <a
              className="font-bold hover:text-useayl"
              href="https://www.unstageetapres.fr"
            >
              www.unstageetapres.fr
            </a>{" "}
            est destiné à l’information personnelle des internautes qui
            l’utilisent.
          </p>

          <p className="text-useabl font-bold md:text-[1.2vw] pt-[4%] sm:text-[6vw]">
            Définitions
          </p>
          <p className="text-useabl text-justify">
            Ce site est la propriété de Un Stage, et Après ? (sigle: USEA).
            <br />
            Forme : Association de loi 1901. Association déclarée le 27/04/2010
            – publiée au Journal officiel le 08/05/2010.
            <br />
            Numéro de SIRET : 537 705 071 00026
            <br />
            Code APE : 9499Z
            <br />
            Adresse du siège social : 18 rue de Varenne, 75007 Paris
            <br />
            Tél du siège social : 01 43 21 80 48
            <br />
            Mail du siège social : contact@usea.fr
            <br />
            Représentant légal de la société : LE COZ Bastien
            <br />
            Fonction du représentant légal de la société : Président
            <br />
            Directeur de la publication du site web : LE COZ Bastien
          </p>

          <p className="text-useabl font-bold md:text-[1.2vw] pt-[2%] sm:text-[6vw]">
            Informations générales prestataire :
          </p>
          <p className="text-useabl text-justify">
            Ce site est hébergé par :
            <br />
            SARL o2switch
            <br />
            Chemin des Pardiaux
            <br />
            63000 Clermont-Ferrand
            <br />
            o2switch.fr
          </p>

          <p className="text-useabl font-bold md:text-[1.2vw] pt-[2%] sm:text-[6vw]">
            Conditions générales d’utilisation du site et des services proposés
          </p>
          <p className="text-useabl text-justify">
            Le Site constitue une œuvre de {`l'esprit`} protégée par les
            dispositions du Code de la Propriété Intellectuelle et des
            Réglementations Internationales applicables. {`L'utilisateur`} ne peut
            en aucune manière réutiliser, céder ou exploiter pour son propre
            compte tout ou partie des éléments ou travaux du Site. L’utilisation
            du site implique l’acceptation pleine et entière des conditions
            générales d’utilisation ci-après décrites. Ces conditions
            d’utilisation sont susceptibles d’être modifiées ou complétées à
            tout moment, les utilisateurs du site{" "}
            <a
              className="font-bold hover:text-useayl"
              href="https://www.unstageetapres.fr"
            >
              www.unstageetapres.fr
            </a>{" "}
            sont donc invités à les consulter de manière régulière. Ce site
            internet est normalement accessible à tout moment aux utilisateurs.
            Une interruption pour raison de maintenance technique peut être
            toutefois décidée par{" "}
            <a
              className="font-bold hover:text-useayl"
              href="https://www.unstageetapres.fr"
            >
              www.unstageetapres.fr
            </a>
            , qui s’efforcera alors de communiquer préalablement aux
            utilisateurs les dates et heures de l’intervention. Le site web{" "}
            <a
              className="font-bold hover:text-useayl"
              href="https://www.unstageetapres.fr"
            >
              www.unstageetapres.fr
            </a>{" "}
            est mis à jour régulièrement par nos équipes responsables. De la
            même façon, les mentions légales peuvent être modifiées à tout
            moment : elles s’imposent néanmoins à l’utilisateur qui est invité à
            s’y référer le plus souvent possible afin d’en prendre connaissance.
          </p>

          <p className="text-useabl font-bold md:text-[1.2vw] pt-[2%] sm:text-[6vw]">
            Description des services fournis
          </p>
          <p className="text-useabl text-justify">
            Le site internet{" "}
            <a
              className="font-bold hover:text-useayl"
              href="https://www.unstageetapres.fr"
            >
              www.unstageetapres.fr
            </a>{" "}
            a pour objet de fournir une information concernant l’ensemble des
            activités de l’association. Un Stage, et Après ? s’efforce de
            fournir sur le site{" "}
            <a
              className="font-bold hover:text-useayl"
              href="https://www.unstageetapres.fr"
            >
              www.unstageetapres.fr
            </a>{" "}
            des informations aussi précises que possible. Toutefois, il ne
            pourra être tenu responsable des oublis, des inexactitudes et des
            carences dans la mise à jour, qu’elles soient de son fait ou du fait
            des tiers partenaires qui lui fournissent ces informations. Toutes
            les informations indiquées sur le site sont données à titre
            indicatif, et sont susceptibles d’évoluer. Par ailleurs, les
            renseignements figurant sur le site{" "}
            <a
              className="font-bold hover:text-useayl"
              href="https://www.unstageetapres.fr"
            >
              www.unstageetapres.fr
            </a>{" "}
            ne sont pas exhaustifs. Ils sont donnés sous réserve de
            modifications ayant été apportées depuis leur mise en ligne.
          </p>

          <p className="text-useabl font-bold md:text-[1.2vw] pt-[2%] sm:text-[6vw]">
            Limitations contractuelles sur les données techniques
          </p>
          <p className="text-useabl text-justify">
            Le site utilise la technologie JavaScript. Le site Internet ne
            pourra être tenu responsable de dommages matériels liés à
            l’utilisation du site. De plus, l’utilisateur du site s’engage à
            accéder au site en utilisant un matériel récent, ne contenant pas de
            virus et avec un navigateur de dernière génération mis-à-jour. Le
            site{" "}
            <a
              className="font-bold hover:text-useayl"
              href="https://www.unstageetapres.fr"
            >
              www.unstageetapres.fr
            </a>{" "}
            est hébergé chez un prestataire sur le territoire de l’Union
            Européenne conformément aux dispositions du Règlement Général sur la
            Protection des Données (RGPD : n° 2016-679). L’objectif est
            d’apporter une prestation qui assure le meilleur taux
            d’accessibilité. L’hébergeur assure la continuité de son service 24
            Heures sur 24, tous les jours de l’année. Il se réserve néanmoins la
            possibilité d’interrompre le service d’hébergement pour les durées
            les plus courtes possibles notamment à des fins de maintenance,
            d’amélioration de ses infrastructures, de défaillance de ses
            infrastructures ou si les Prestations et Services génèrent un trafic
            réputé anormal. Un Stage, et Après ? et l’hébergeur ne pourront être
            tenus responsables en cas de dysfonctionnement du réseau Internet,
            des lignes téléphoniques ou du matériel informatique et de
            téléphonie lié notamment à l’encombrement du réseau empêchant
            l’accès au serveur.
          </p>

          <p className="text-useabl font-bold md:text-[1.2vw] pt-[2%] sm:text-[6vw]">
            Propriété intellectuelle et contrefaçons
          </p>
          <p className="text-useabl text-justify">
            L’association est propriétaire des droits de propriété
            intellectuelle et détient les droits d’usage sur tous les éléments
            accessibles sur le site internet, notamment les textes, images,
            graphismes, logos, vidéos, icônes et sons. Toute reproduction,
            représentation, modification, publication, adaptation de tout ou
            partie des éléments du site, quel que soit le moyen ou le procédé
            utilisé, est interdite, sauf autorisation écrite préalable de :{" "}
            <a
              className="font-bold hover:text-useayl"
              href="https://www.unstageetapres.fr"
            >
              www.unstageetapres.fr
            </a>
            . Toute exploitation non autorisée du site ou de l’un quelconque des
            éléments qu’il contient sera considérée comme constitutive d’une
            contrefaçon et poursuivie conformément aux dispositions des articles
            L.335-2 et suivants du Code de Propriété Intellectuelle.
          </p>

          <p className="text-useabl font-bold md:text-[1.2vw] pt-[2%] sm:text-[6vw]">
            Limitations de responsabilité
          </p>
          <p className="text-useabl text-justify">
            L’association agit en tant qu’éditeur du site.{" "}
            <a
              className="font-bold hover:text-useayl"
              href="https://www.unstageetapres.fr"
            >
              www.unstageetapres.fr
            </a>{" "}
            est responsable de la qualité et de la véracité du contenu qu’il
            publie. L’équipe ne pourra être tenue responsable des dommages
            directs et indirects causés au matériel de l’utilisateur, lors de
            l’accès au site internet{" "}
            <a
              className="font-bold hover:text-useayl"
              href="https://www.unstageetapres.fr"
            >
              www.unstageetapres.fr
            </a>
            , et résultant soit de l’utilisation d’un matériel ne répondant pas
            aux spécifications indiquées au point 4, soit de l’apparition d’un
            bug ou d’une incompatibilité.{" "}
            <a
              className="font-bold hover:text-useayl"
              href="https://www.unstageetapres.fr"
            >
              www.unstageetapres.fr
            </a>{" "}
            ne pourra également être tenu responsable des dommages indirects
            (tels par exemple qu’une perte de marché ou perte d’une chance)
            consécutifs à l’utilisation du site. Des espaces interactifs
            (possibilité de poser des questions dans l’espace contact) sont à la
            disposition des utilisateurs. Nous nous reservons le droit de
            supprimer, sans mise en demeure préalable, tout contenu déposé dans
            cet espace qui contreviendrait à la législation applicable en
            France, en particulier aux dispositions relatives à la protection
            des données. Le cas échéant, l’association se réserve également la
            possibilité de mettre en cause la responsabilité civile et/ou pénale
            de l’utilisateur, notamment en cas de message à caractère raciste,
            injurieux, diffamant, ou pornographique, quel que soit le support
            utilisé (texte, photographie …).
          </p>

          <p className="text-useabl font-bold md:text-[1.2vw] pt-[2%] sm:text-[6vw]">
            Gestion des données personnelles
          </p>
          <p className="text-useabl text-justify">
            {`L'utilisateur`} est informé des réglementations concernant la
            communication marketing, la loi du 21 Juin 2014 pour la confiance
            dans l’Economie Numérique, la Loi Informatique et Liberté du 06 Août
            2004 ainsi que du Règlement Général sur la Protection des Données
            (RGPD : n° 2016-679).
          </p>

          <p className="text-useabl font-bold md:text-[1.2vw] pt-[2%] sm:text-[6vw]">
            Responsables de la collecte des données personnelles
          </p>
          <p className="text-useabl text-justify">
            Pour les Données Personnelles collectées dans le cadre de la
            création du compte personnel de l’Utilisateur et de sa navigation
            sur le Site, le responsable du traitement des Données Personnelles
            est : Un Stage, et Après ?, représenté par Bastien Le Coz, son
            représentant légal. En tant que responsable du traitement des
            données qu’il collecte,{" "}
            <a
              className="font-bold hover:text-useayl"
              href="https://www.unstageetapres.fr"
            >
              www.unstageetapres.fr
            </a>{" "}
            s’engage à respecter le cadre des dispositions légales en vigueur.
            Il lui appartient notamment à l() d’établir les finalités de ses
            traitements de données, de fournir à ses prospects et utilisateurs,
            à partir de la collecte de leurs consentements, une information
            complète sur le traitement de leurs données personnelles et de
            maintenir un registre des traitements conforme à la réalité. Chaque
            fois que{" "}
            <a
              className="font-bold hover:text-useayl"
              href="https://www.unstageetapres.fr"
            >
              www.unstageetapres.fr
            </a>{" "}
            traite des Données Personnelles, nous prenons toutes les mesures
            raisonnables pour s’assurer de l’exactitude et de la pertinence des
            Données Personnelles au regard des finalités pour lesquelles nous
            les traitons.
          </p>

          <p className="text-useabl font-bold md:text-[1.2vw] pt-[2%] sm:text-[6vw]">
            Finalité des données collectées
          </p>
          <p className="text-useabl text-justify">
            Le site{" "}
            <a
              className="font-bold hover:text-useayl"
              href="https://www.unstageetapres.fr"
            >
              www.unstageetapres.fr
            </a>{" "}
            est susceptible de traiter tout ou partie des données pour permettre
            la navigation sur le Site et la gestion des informations des
            utilisateur (données de connexion et d’utilisation du Site), moyens
            de prévention et de lutte contre la fraude informatique (spamming,
            hacking…).
            <br />
            Le matériel informatique utilisé pour la navigation et {`l'adresse`} IP
            sont afin {`d'améliorer`} la navigation sur le Site (données de
            connexion et {`d'utilisation`}) et mener des campagnes de communication
            (mail).
            <br />
            Un Stage, et Après ? ne commercialise pas vos données personnelles
            qui sont donc uniquement utilisées par nécessité ou à des fins
            statistiques et d’analyses.
          </p>

          <p className="text-useabl font-bold md:text-[1.2vw] pt-[2%] sm:text-[6vw]">
            Droit d’accès, de rectification et d’opposition
          </p>
          <p className="text-useabl text-justify">
            Conformément à la réglementation européenne en vigueur, les
            utilisateurs de{" "}
            <a
              className="font-bold hover:text-useayl"
              href="https://www.unstageetapres.fr"
            >
              www.unstageetapres.fr
            </a>{" "}
            disposent des droits suivants :
            <br />
            Droit d’accès (article 15 RGPD) et de rectification (article 16
            RGPD), de mise à jour, de complétude des données des Utilisateurs
            droit de verrouillage ou d’effacement des données des Utilisateurs à
            caractère personnel (article 17 du RGPD), lorsqu’elles sont
            inexactes, incomplètes, équivoques, périmées, ou dont la collecte,
            l’utilisation, la communication ou la conservation est interdite
            <br />
            Droit de retirer à tout moment un consentement (article 13-2c RGPD)
            <br />
            Droit à la limitation du traitement des données des Utilisateurs
            (article 18 RGPD)
            <br />
            Droit d’opposition au traitement des données des Utilisateurs
            (article 21 RGPD)
            <br />
            Droit à la portabilité des données que les Utilisateurs auront
            fournies, lorsque ces données font l’objet de traitements
            automatisés fondés sur leur consentement ou sur un contrat (article
            20 RGPD)
            <br />
            Droit de définir le sort des données des Utilisateurs après leur
            mort et de choisir à qui{" "}
            <a
              className="font-bold hover:text-useayl"
              href="https://www.unstageetapres.fr"
            >
              www.unstageetapres.fr
            </a>{" "}
            devra communiquer (ou non) ses données à un tiers qu’ils aura
            préalablement désigné.
            <br />
            <br />
            Si l’Utilisateur souhaite savoir comment{" "}
            <a
              className="font-bold hover:text-useayl"
              href="https://www.unstageetapres.fr"
            >
              www.unstageetapres.fr
            </a>{" "}
            utilise ses données personnelles, demander à les rectifier ou
            s’oppose à leur traitement, l’Utilisateur peut contacter Un stage,
            et après par écrit à l’adresse suivante :
            <br />
            <br />
            <b>Un Stage, et Après ?</b>
            <br />
            18, rue de Varenne
            <br />
            75007 Paris
            <br />
            <br />
            Dans ce cas, l’Utilisateur doit indiquer les Données Personnelles
            qu’il souhaiterait que{" "}
            <a
              className="font-bold hover:text-useayl"
              href="https://www.unstageetapres.fr"
            >
              www.unstageetapres.fr
            </a>{" "}
            corrige, mette à jour ou supprime, en s’identifiant précisément avec
            une copie d’une pièce d’identité (carte d’identité ou passeport).
            Les demandes de suppression de Données Personnelles seront soumises
            aux obligations qui sont imposées par la loi, notamment en matière
            de conservation ou d’archivage des documents. Enfin, les
            Utilisateurs de{" "}
            <a
              className="font-bold hover:text-useayl"
              href="https://www.unstageetapres.fr"
            >
              www.unstageetapres.fr
            </a>{" "}
            peuvent déposer une réclamation auprès des autorités de contrôle, et
            notamment de la CNIL (https://www.cnil.fr/fr/plaintes).
          </p>

          <p className="text-useabl font-bold md:text-[1.2vw] pt-[2%] sm:text-[6vw]">
            Non-communication des données personnelles
          </p>
          <p className="text-useabl text-justify">
            <a
              className="font-bold hover:text-useayl"
              href="https://www.unstageetapres.fr"
            >
              www.unstageetapres.fr
            </a>{" "}
            s’interdit de traiter, héberger ou transférer les Informations
            collectées sur ses utilisateurs vers un pays situé en dehors de
            l’Union européenne ou reconnu comme « non adéquat » par la
            Commission européenne sans en informer préalablement les
            utilisateurs. <br />
            <a
              className="font-bold hover:text-useayl"
              href="https://www.unstageetapres.fr"
            >
              www.unstageetapres.fr
            </a>{" "}
            s’engage à prendre toutes les précautions nécessaires afin de
            préserver la sécurité des Informations et notamment qu’elles ne
            soient pas communiquées à des personnes non autorisées. Cependant,
            si un incident impactant {`l'intégrité`} ou la confidentialité des
            Informations de {`l'utilisateur`} est portée à la connaissance de{" "}
            <a
              className="font-bold hover:text-useayl"
              href="https://www.unstageetapres.fr"
            >
              www.unstageetapres.fr
            </a>
            , celle-ci devra dans les meilleurs délais informer {`l'utilisateur`} et
            lui communiquer les mesures de corrections prises. Par ailleurs{" "}
            <a
              className="font-bold hover:text-useayl"
              href="https://www.unstageetapres.fr"
            >
              www.unstageetapres.fr
            </a>{" "}
            ne collecte aucune « données sensibles ». Les Données Personnelles
            de l’utilisateur peuvent être traitées par des filiales de{" "}
            <a
              className="font-bold hover:text-useayl"
              href="https://www.unstageetapres.fr"
            >
              www.unstageetapres.fr
            </a>{" "}
            et des sous-traitants (prestataires de services), exclusivement afin
            de réaliser les finalités de la présente politique. Dans la limite
            de leurs attributions respectives et pour les finalités rappelées
            ci-dessus, les principales personnes susceptibles d’avoir accès aux
            données des utilisateurs de{" "}
            <a
              className="font-bold hover:text-useayl"
              href="https://www.unstageetapres.fr"
            >
              www.unstageetapres.fr
            </a>{" "}
            sont principalement les agents de notre service utilisateur.rice.
          </p>

          <p className="text-useabl font-bold md:text-[1.2vw] pt-[2%] sm:text-[6vw]">
            Notification d’incident
          </p>
          <p className="text-useabl text-justify">
            Quels que soient les efforts fournis, aucune méthode de transmission
            sur Internet et aucune méthode de stockage électronique n’est
            complètement sûre. Nous ne pouvons en conséquence pas garantir une
            sécurité absolue. Si nous prenions connaissance d’une brèche de la
            sécurité, nous avertirions les utilisateurs concernés afin qu’ils
            puissent prendre les mesures appropriées. Nos procédures de
            notification d’incident tiennent compte de nos obligations légales,
            qu’elles se situent au niveau national ou européen. Nous nous
            engageons à informer pleinement nos utilisateur.rices de toutes les
            questions relevant de la sécurité de leur compte et à leur fournir
            toutes les informations nécessaires pour les aider à respecter leurs
            propres obligations réglementaires en matière de reporting. Aucune
            information personnelle de l’utilisateur du site{" "}
            <a
              className="font-bold hover:text-useayl"
              href="https://www.unstageetapres.fr"
            >
              www.unstageetapres.fr
            </a>{" "}
            n’est publiée à l’insu de l’utilisateur, échangée, transférée, cédée
            ou vendue sur un support quelconque à des tiers.{" "}
          </p>

          <p className="text-useabl font-bold md:text-[1.2vw] pt-[2%] sm:text-[6vw]">
            Sécurité
          </p>
          <p className="text-useabl text-justify">
            Pour assurer la sécurité et la confidentialité des Données
            Personnelles,{" "}
            <a
              className="font-bold hover:text-useayl"
              href="https://www.unstageetapres.fr"
            >
              www.unstageetapres.fr
            </a>{" "}
            utilise des réseaux protégés par des dispositifs standards tels que
            par pare-feu. Lors du traitement des Données Personnelles,{" "}
            <a
              className="font-bold hover:text-useayl"
              href="https://www.unstageetapres.fr"
            >
              www.unstageetapres.fr
            </a>{" "}
            prend toutes les mesures raisonnables visant à les protéger contre
            toute perte, utilisation détournée, accès non autorisé, divulgation,
            altération ou destruction.
          </p>

          <p className="text-useabl font-bold md:text-[1.2vw] pt-[2%] sm:text-[6vw]">
            Liens hypertextes « cookies » et balises (“tags”) internet
          </p>
          <p className="text-useabl text-justify">
            Le site{" "}
            <a
              className="font-bold hover:text-useayl"
              href="https://www.unstageetapres.fr"
            >
              www.unstageetapres.fr
            </a>{" "}
            contient un certain nombre de liens hypertextes vers d’autres sites,
            mis en place avec l’autorisation de{" "}
            <a
              className="font-bold hover:text-useayl"
              href="https://www.unstageetapres.fr"
            >
              www.unstageetapres.fr
            </a>
            . Cependant,{" "}
            <a
              className="font-bold hover:text-useayl"
              href="https://www.unstageetapres.fr"
            >
              www.unstageetapres.fr
            </a>{" "}
            n’a pas la possibilité de vérifier le contenu des sites ainsi
            visités, et n’assumera en conséquence aucune responsabilité de ce
            fait. Sauf si vous décidez de désactiver les cookies, vous acceptez
            que le site puisse les utiliser. Vous pouvez à tout moment
            désactiver ces cookies et ce gratuitement à partir des possibilités
            de désactivation qui vous sont offertes et rappelées ci-après,
            sachant que cela peut réduire ou empêcher l’accessibilité à tout ou
            partie des Services proposés par le site.
          </p>

          <p className="text-useabl font-bold md:text-[1.2vw] pt-[2%] sm:text-[6vw]">
            « COOKIES »
          </p>
          <p className="text-useabl text-justify">
            Un « cookie » est un petit fichier d’information envoyé sur le
            navigateur de l’Utilisateur et enregistré au sein du terminal de
            l’Utilisateur (ex : ordinateur, smartphone), (ci-après « Cookies »).
            Ce fichier comprend des informations telles que le nom de domaine de
            l’Utilisateur, le fournisseur d’accès Internet de l’Utilisateur, le
            système d’exploitation de l’Utilisateur, ainsi que la date et
            l’heure d’accès. Les Cookies ne risquent en aucun cas d’endommager
            le terminal de l’Utilisateur.
            <a
              className="font-bold hover:text-useayl"
              href="https://www.unstageetapres.fr"
            >
              www.unstageetapres.fr
            </a>{" "}
            est susceptible de traiter les informations de l’Utilisateur
            concernant sa visite du Site, telles que les pages consultées, les
            recherches effectuées. Ces informations permettent à{" "}
            <a
              className="font-bold hover:text-useayl"
              href="https://www.unstageetapres.fr"
            >
              www.unstageetapres.fr
            </a>{" "}
            d’améliorer le contenu du Site, de la navigation de l’Utilisateur.
            Les Cookies facilitant la navigation et/ou la fourniture des
            services proposés par le Site, l’Utilisateur peut configurer son
            navigateur pour qu’il lui permette de décider s’il souhaite ou non
            les accepter de manière à ce que des Cookies soient enregistrés dans
            le terminal ou, au contraire, qu’ils soient rejetés, soit
            systématiquement, soit selon leur émetteur. L’Utilisateur peut
            également configurer son logiciel de navigation de manière à ce que
            l’acceptation ou le refus des Cookies lui soient proposés
            ponctuellement, avant qu’un Cookie soit susceptible d’être
            enregistré dans son terminal.{" "}
            <a
              className="font-bold hover:text-useayl"
              href="https://www.unstageetapres.fr"
            >
              www.unstageetapres.fr
            </a>{" "}
            informe l’Utilisateur que, dans ce cas, il se peut que les
            fonctionnalités de son logiciel de navigation ne soient pas toutes
            disponibles. Si l’Utilisateur refuse l’enregistrement de Cookies
            dans son terminal ou son navigateur, ou si l’Utilisateur supprime
            ceux qui y sont enregistrés, l’Utilisateur est informé que sa
            navigation et son expérience sur le Site peuvent être limitées. Cela
            pourrait également être le cas lorsque{" "}
            <a
              className="font-bold hover:text-useayl"
              href="https://www.unstageetapres.fr"
            >
              www.unstageetapres.fr
            </a>{" "}
            ou l’un de ses prestataires ne peut pas reconnaître, à des fins de
            compatibilité technique, le type de navigateur utilisé par le
            terminal, les paramètres de langue et d’affichage ou le pays depuis
            lequel le terminal semble connecté à Internet. Le cas échéant,{" "}
            <a
              className="font-bold hover:text-useayl"
              href="https://www.unstageetapres.fr"
            >
              www.unstageetapres.fr
            </a>{" "}
            décline toute responsabilité pour les conséquences liées au
            fonctionnement dégradé du Site et des services éventuellement
            proposés par{" "}
            <a
              className="font-bold hover:text-useayl"
              href="https://www.unstageetapres.fr"
            >
              www.unstageetapres.fr
            </a>
            , résultant (i) du refus de Cookies par l’Utilisateur (ii) de
            l’impossibilité pour{" "}
            <a
              className="font-bold hover:text-useayl"
              href="https://www.unstageetapres.fr"
            >
              www.unstageetapres.fr
            </a>{" "}
            d’enregistrer ou de consulter les Cookies nécessaires à leur
            fonctionnement du fait du choix de l’Utilisateur. Pour la gestion
            des Cookies et des choix de l’Utilisateur, la configuration de
            chaque navigateur est différente. Elle est décrite dans le menu
            d’aide du navigateur, qui permettra de savoir de quelle manière
            l’Utilisateur peut modifier ses souhaits en matière de Cookies. À
            tout moment, l’Utilisateur peut faire le choix d’exprimer et de
            modifier ses souhaits en matière de Cookies.{" "}
            <a
              className="font-bold hover:text-useayl"
              href="https://www.unstageetapres.fr"
            >
              www.unstageetapres.fr
            </a>{" "}
            pourra en outre faire appel aux services de prestataires externes
            pour l’aider à recueillir et traiter les informations décrites dans
            cette section. Enfin, en cliquant sur les icônes dédiées aux réseaux
            sociaux Instagram, YouTube et LinkedIn figurant sur le Site de{" "}
            <a
              className="font-bold hover:text-useayl"
              href="https://www.unstageetapres.fr"
            >
              www.unstageetapres.fr
            </a>{" "}
            ou dans son application mobile et si l’Utilisateur a accepté le
            dépôt de cookies en poursuivant sa navigation sur le Site Internet
            ou l’application mobile de{" "}
            <a
              className="font-bold hover:text-useayl"
              href="https://www.unstageetapres.fr"
            >
              www.unstageetapres.fr
            </a>
            , Instagram, YouTube et LinkedIn peuvent également déposer des
            cookies sur vos terminaux (ordinateur, tablette, téléphone
            portable). Ces types de cookies ne sont déposés sur vos terminaux
            qu’à condition que vous y consentiez, en continuant votre navigation
            sur le Site Internet ou l’application mobile de{" "}
            <a
              className="font-bold hover:text-useayl"
              href="https://www.unstageetapres.fr"
            >
              www.unstageetapres.fr
            </a>
            . À tout moment, l’Utilisateur peut néanmoins revenir sur son
            consentement à ce que{" "}
            <a
              className="font-bold hover:text-useayl"
              href="https://www.unstageetapres.fr"
            >
              www.unstageetapres.fr
            </a>{" "}
            dépose ce type de cookies.
          </p>

          <p className="text-useabl font-bold md:text-[1.2vw] pt-[2%] sm:text-[6vw]">
            Droit applicable et attribution de juridiction
          </p>
          <p className="text-useabl text-justify">
            Tout litige en relation avec l’utilisation du site{" "}
            <a
              className="font-bold hover:text-useayl"
              href="https://www.unstageetapres.fr"
            >
              www.unstageetapres.fr
            </a>{" "}
            est soumis au droit français. En dehors des cas où la loi ne le
            permet pas, il est fait attribution exclusive de juridiction aux
            tribunaux compétents de Paris.
          </p>
        </motion.div>
      </div>
  );
}
