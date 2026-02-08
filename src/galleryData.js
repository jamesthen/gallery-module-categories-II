import imagefile1 from './assets/001.jpg';
import imagefile2 from './assets/002.jpg';
import imagefile3 from './assets/003.jpg';
import imagefile4 from './assets/004.jpg';
import imagefile5 from './assets/005.jpg';

export const galleryData = [
  {
    title: 'On the land',
    slides: [
      {
        img: `url(${imagefile1})`,
        title: 'Hoi An, Vietnam',
        description:
          'A glassy river in the rural areas of central Vietnam. Crop burnings happen here.',
      },
      {
        img: `url(${imagefile2})`,
        title: 'Oaxaca, Mexico',
        description:
          'Prickly thorns of Cactus in a historic fort in central Oaxaca.',
      },
      {
        img: `url(${imagefile3})`,
        title: 'Tapei, Taiwan',
        description: 'Outside a coffee shop.',
      },
    ],
  },
  {
    title: 'In the Sea',
    slides: [
      {
        img: `url(${imagefile4})`,
        title: 'Victoria Peak, Hong Kong',
        description: 'At night.',
      },
      {
        img: `url(${imagefile5})`,
        title: 'National Museum, Taiwan',
        description: 'Monks look at a Jade display.',
      },
    ],
  },
];
