export interface Product {
  id: number;
  name: string;
  origin: string;
  category: string;
  roast: string;
  price: number;
  weight: string;
  description: string;
  notes: string[];
  image: string;
  rating: number;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Ethiopian Yirgacheffe",
    origin: "Etiopía",
    category: "Origen Único",
    roast: "Claro",
    price: 18.50,
    weight: "340g",
    description: "Un café excepcional de la región de Yirgacheffe, cultivado a más de 2,000 metros de altitud. Este café presenta notas florales y cítricas que lo hacen único en su categoría. Procesado mediante el método lavado para resaltar su perfil limpio y brillante.",
    notes: ["Jazmín", "Bergamota", "Limón", "Miel"],
    image: "https://image.qwenlm.ai/generated-images/b6ae1911-e0dd-46b7-834a-2500fe546709/_result.png",
    rating: 4.9
  },
  {
    id: 2,
    name: "Col Supremo Huila",
    origin: "Colombia",
    category: "Origen Único",
    roast: "Medio",
    price: 16.00,
    weight: "340g",
    description: "Proveniente de la región de Huila en Colombia, este café es cultivado por pequeños productores a 1,700 metros de altitud. Su perfil equilibrado combina dulzura con acidez brillante, creando una taza armoniosa y compleja.",
    notes: ["Caramelo", "Naranja", "Chocolate con leche", "Nuez"],
    image: "https://image.qwenlm.ai/generated-images/813fdff9-9431-4ac8-8ef2-2d21b588fa85/_result.png",
    rating: 4.7
  },
  {
    id: 3,
    name: "Guatemala Antigua",
    origin: "Guatemala",
    category: "Origen Único",
    roast: "Medio-Oscuro",
    price: 17.25,
    weight: "340g",
    description: "Cultivado en los fértiles suelos volcánicos de la región de Antigua, este café ofrece un cuerpo completo y sedoso. Las cenizas volcánicas enriquecen el suelo, aportando minerales que se reflejan en su perfil de sabor profundo y especiado.",
    notes: ["Chocolate oscuro", "Especias", "Ciruela", "Tabaco"],
    image: "https://image.qwenlm.ai/generated-images/0f9e185b-18ed-4485-ad0f-f9c0f8417108/_result.png",
    rating: 4.8
  },
  {
    id: 4,
    name: "Brazil Santos",
    origin: "Brasil",
    category: "Origen Único",
    roast: "Claro",
    price: 14.75,
    weight: "340g",
    description: "Un café brasileño de la región de Santos, conocido por su suavidad y baja acidez. Procesado naturalmente, este café desarrolla notas dulces y afrutadas que lo hacen perfecto para quienes buscan una experiencia suave y reconfortante.",
    notes: ["Avellana", "Chocolate", "Dulce de leche", "Frutas secas"],
    image: "https://image.qwenlm.ai/generated-images/ae670437-4c45-4b51-90d6-b4f1d0172c56/_result.png",
    rating: 4.5
  },
  {
    id: 5,
    name: "Kenya AA Plus",
    origin: "Kenia",
    category: "Premium",
    roast: "Medio",
    price: 22.00,
    weight: "250g",
    description: "Uno de los cafés más prestigiosos del mundo. Los granos AA Plus de Kenia son seleccionados por su tamaño superior y densidad. Su perfil vibrante y complejo es el resultado del proceso lavado y las condiciones únicas de cultivo en las tierras altas kenianas.",
    notes: ["Grosella negra", "Tomate", "Pomelo", "Caña de azúcar"],
    image: "https://image.qwenlm.ai/generated-images/15ffb47a-8a21-4769-8b7a-06088d060c61/_result.png",
    rating: 5.0
  },
  {
    id: 6,
    name: "Blend Artesano",
    origin: "Mezcla",
    category: "Blend",
    roast: "Medio-Oscuro",
    price: 15.50,
    weight: "340g",
    description: "Nuestra mezcla signature combina granos de Colombia, Brasil y Etiopía para crear un perfil equilibrado y versátil. Perfecto para espresso o métodos de filtrado, este blend ofrece consistencia y complejidad en cada taza.",
    notes: ["Chocolate", "Almendra", "Cacao", "Caramelo"],
    image: "https://image.qwenlm.ai/generated-images/f974a9c5-2e14-4d3b-96b1-6c0170f25bff/_result.png",
    rating: 4.6
  }
];

export const categories = ["Todos", "Origen Único", "Premium", "Blend"];
export const roasts = ["Todos", "Claro", "Medio", "Medio-Oscuro", "Oscuro"];
