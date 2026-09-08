import FirstHomePage from "@/templates/first/pages/HomePage";
import FirstLayout from "@/templates/first/layout";
import SecondHomePage from "@/templates/second/pages/HomePage";
import SecondLayout from "@/templates/second/layout";

export default function RootPage() {
  const activeTemplate = process.env.ACTIVE_TEMPLATE || "second";

  if (activeTemplate === "first") {
    return (
      <FirstLayout>
        <FirstHomePage />
      </FirstLayout>
    );
  }

  return (
    <SecondLayout>
      <SecondHomePage />
    </SecondLayout>
  );
}
