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

export interface HomesResponse {
  data: Home[];
}

export interface HomesCountResponse {
  data: {
    count: number;
  };
}