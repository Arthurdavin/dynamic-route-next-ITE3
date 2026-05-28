import ButtonComponent from "@/Components/ButtonComponent";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2 gap-2">
      <h1 className="text-6xl font-bold text-center">Welcome to nextjs </h1>
      <ButtonComponent name={"Button 1"} background="red" />
      <ButtonComponent name={"Button 2"} background="yellow" />
      <ButtonComponent background="blue" />
      {/* <Certificate/>
      <ButtonStateComponent/> */}
    </div>
  );
}
