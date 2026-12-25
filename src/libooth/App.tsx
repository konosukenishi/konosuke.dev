import Header, {
  HeaderAuthor,
  HeaderByline,
  HeaderContent,
  HeaderLink,
  HeaderLinkList,
  HeaderTitle,
} from "@/components/Header.tsx";
import { Button } from "@/components/ui/button.tsx";

export default function App() {
  return (
    <>
      <Header>
        <HeaderTitle>
          <img src="/libooth/logo.svg" alt="" />
          Libooth
        </HeaderTitle>
        <HeaderByline>
          <HeaderAuthor src="/avatar.png" alt="Konosuke Nishi" href="/" />
        </HeaderByline>
        <HeaderContent>
          <HeaderLinkList>
            <HeaderLink href="#features">機能</HeaderLink>
            <HeaderLink href="#usage">使い方</HeaderLink>
          </HeaderLinkList>
          <Button>使ってみる</Button>
        </HeaderContent>
      </Header>

      <main></main>
    </>
  );
}
