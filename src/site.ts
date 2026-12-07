// Réglages du site : modifiez ici les informations de l'association.
// Une valeur vide ('') masque l'élément correspondant sur le site.
export const site = {
  nom: 'Delos 31',
  description:
    "Delos 31, association révolutionnaire d'art contemporain à Paris. L'art pour faire société, de l'île d'Apollon jusqu'au 31e siècle.",
  email: 'bonjour@delos31.com',
  ville: 'Paris',

  // Lien vers la page d'adhésion HelloAsso (https://www.helloasso.com/associations/...)
  adhesionUrl: '',

  // Lien vers la page de soutien / don HelloAsso (bandeau « Soutien » de la page Adhésion)
  soutienUrl: '',

  // Réseaux sociaux : ajoutez { nom: 'Instagram', url: 'https://instagram.com/...' }
  reseaux: [
    { nom: 'Instagram', url: 'https://www.instagram.com/del0s31/' },
    { nom: 'Facebook', url: 'https://www.facebook.com/people/Delos31/61596281978505/' },
    { nom: 'X', url: 'https://x.com/del0s31' },
  ] as { nom: string; url: string }[],

  // Mentions légales
  legal: {
    siege: '17 rue Saint-Romain, 75006 Paris', // adresse du siège social
    rna: 'W751286194', // numéro RNA
    directeurPublication: 'Alexis Faillant, président',
    hebergeur: 'OVH SAS (OVHcloud)',
    hebergeurAdresse: '2 rue Kellermann, 59100 Roubaix, France', // adresse postale de l'hébergeur
    hebergeurSite: 'https://www.ovhcloud.com',
  },

  comite: [
    { role: 'Président', nom: 'Alexis Faillant' },
    { role: 'Responsable artistique', nom: 'Anna Smith' },
    { role: 'Responsable événement', nom: 'Léo Pujol Dubreil' },
    { role: 'Responsable trésorerie', nom: 'Mila Maurand' },
  ],
};
