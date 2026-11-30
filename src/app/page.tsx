import { redirect } from "next/navigation";
import {
  getPublicLocale,
  type PublicSearchParams,
} from "@/components/public-site/locale.server";

// La landing viu a /ca, /es i /en. La redirecció de l'arrel la fa
// `src/proxy.ts` (308 a /ca sense preferència, 307 amb idioma desat);
// aquesta pàgina només queda com a reserva si el proxy no s'executa.
export default async function RootPage({
  searchParams,
}: {
  searchParams: PublicSearchParams;
}) {
  redirect(`/${await getPublicLocale(searchParams)}`);
}
