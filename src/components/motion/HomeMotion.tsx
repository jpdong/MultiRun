export default function HomeTitle({
  text,
}: {
  text: string;
  locale?: string;
}) {
  return <h1>{text}</h1>;
}
