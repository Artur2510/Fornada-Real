export function AboutSection() {
  return (
    <section aria-labelledby="sobre-heading" className="bg-brand-cream px-4 py-14 sm:px-6">
      <div className="mx-auto max-w-3xl">
        <h2
          id="sobre-heading"
          className="font-display text-2xl font-bold text-brand-brown-dark sm:text-3xl"
        >
          Biscoitos artesanais para revenda
        </h2>
        <div className="mt-3 h-px w-16 bg-gradient-to-r from-brand-gold to-transparent" />

        <p className="mt-4 text-brand-brown-dark/90">
          Somos especializados em <strong className="text-brand-brown-dark">biscoitos
          artesanais mineiros</strong>, com <strong className="text-brand-gold">qualidade
          premium</strong> em cada caixa — prontos para você revender e encantar seus
          clientes.
        </p>

        <h3 className="mt-6 font-display text-xl font-semibold text-brand-brown-dark">
          Uma tradição biscoiteira genuinamente mineira
        </h3>
        <p className="mt-3 text-brand-brown-dark/90">
          Há gerações, famílias produtoras seguem receitas tradicionais, com ingredientes
          selecionados e o cuidado de um processo caseiro. É essa tradição — e não apenas o
          produto — que a Fornada Real leva até o seu ponto de venda: biscoitos de sabor
          autêntico, prontos para encantar seus clientes.
        </p>

        <h3 className="mt-6 font-display text-xl font-semibold text-brand-brown-dark">
          Fornecedor de biscoitos no atacado para o seu negócio
        </h3>
        <p className="mt-3 text-brand-brown-dark/90">
          Trabalhamos como <strong>fornecedor de biscoitos para o seu negócio</strong>,
          oferecendo biscoitos artesanais mineiros no atacado, com pedido mínimo acessível e
          entrega organizada por caixa fechada de 60 unidades ou combinações personalizadas.
          Se você revende biscoitos doces e salgados artesanais, a Fornada Real é o parceiro
          ideal para diversificar seu mix de produtos com qualidade premium.
        </p>
      </div>
    </section>
  );
}
