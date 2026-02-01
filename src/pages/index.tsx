import { GetServerSideProps } from "next";
import Link from "next/link";

type HomeProps = {
  message: string;
};

export default function Home({ message }: HomeProps) {
  return (
    <div>
      <h1>{message}</h1>
      <h2><Link href="/about">Go to About Page</Link>
      </h2>
    </div>
  );
}

export const getServerSideProps: GetServerSideProps = async () => {
  return {
    props: {
      message: "Welcome to Next.js",
    },
  };
};
