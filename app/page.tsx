export const dynamic = "force-dynamic";
export default async function Home({ searchParams }: { searchParams: Promise<{ paid?: string }> }) {
  const { paid } = await searchParams;
  return (
    <main>
      <h1>Dawati Buddy</h1>
      {paid ? <p>Asante! Once your payment is confirmed, your access link will arrive by email. Check spam too.</p> : <>
        <p>A little face for your desk that keeps you company and times your study sessions.</p>
        <form action="/api/pay" method="post">
          <input type="email" name="email" placeholder="Your email" aria-label="Your email" required />
          <button className="buy">Pay KSh {process.env.PRICE_KES}</button>
        </form>
      </>}
    </main>
  );
}
