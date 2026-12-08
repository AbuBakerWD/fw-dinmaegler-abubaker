export interface HomeThumbnail {
  path: string;
  width: number;
  height: number;
}

export interface Home {
  id: string;
  slug: string;
  type: string;
  energylabel: string;
  price: number;
  cost: number;
  rooms: string;
  address1: string;
  address2: string;
  postalcode: number;
  city: string;
  createdAt: string;
  thumbnail: HomeThumbnail;
}

export interface HomeAgent {
  name: string;
  slug: string;
  title: string;
  phone: string;
  email: string;
  description: string;
  image: HomeThumbnail;
}

export interface HomeDetails
  extends Omit<Home, "thumbnail"> {
  gross: number;
  netto: number;
  payment: number;
  livingspace: number;
  basementsize: number;
  lotsize: number;
  description: string;
  built: number;
  remodel: number;
  lat: number;
  long: number;
  images: HomeThumbnail[];
  floorplan: HomeThumbnail;
  agent: HomeAgent;
}

export interface HomesResponse {
  data: Home[];
}

export interface HomesCountResponse {
  data: {
    count: number;
  };
}

export interface HomeDetailsResponse {
  data: HomeDetails;
}