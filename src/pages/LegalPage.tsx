import { Link } from "react-router-dom"
import { EMAIL, LEGAL_NAV } from "../data/site"
import seoRoutes from "../data/seo-routes.json"
import { SITE_URL, useSeo } from "../lib/seo"

export default function LegalPage({ document }: { document: 0 | 1 }) {
  const { label, to } = LEGAL_NAV[document]
  const { title, description } = seoRoutes[to]
  const related = LEGAL_NAV[document === 0 ? 1 : 0]

  useSeo({
    title,
    description,
    path: to,
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: title,
      description,
      url: `${SITE_URL}${to}`,
    },
  })

  return (
    <article className="mx-auto max-w-3xl px-5 pt-28 pb-16 sm:pt-36 sm:pb-20">
      <h1 className="font-head text-4xl font-bold text-off sm:text-5xl">
        {label}
      </h1>
      <div className="mt-8 space-y-6 leading-relaxed text-mist [&_h2]:mb-2 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-off">
        {document === 0 ? <PrivacyPolicy /> : <TermsOfUse />}
        <section>
          <h2>Contato</h2>
          <p>
            Para dúvidas ou solicitações sobre este documento, escreva para{" "}
            <a className="text-off underline" href={`mailto:${EMAIL}`}>
              {EMAIL}
            </a>
            .
          </p>
        </section>
      </div>
      <Link
        to={related.to}
        className="mt-6 inline-flex min-h-11 items-center text-off underline"
      >
        {related.label}
      </Link>
    </article>
  )
}

function PrivacyPolicy() {
  return (
    <>
      <section>
        <h2>Quem trata seus dados</h2>
        <p>
          A VersaVisual, sediada no Rio de Janeiro, é responsável pelo
          tratamento dos dados pessoais descritos nesta política, nos termos da
          Lei Geral de Proteção de Dados (LGPD).
        </p>
      </section>
      <section>
        <h2>Dados coletados e finalidades</h2>
        <p>
          Ao solicitar um diagnóstico visual, você pode informar nome, e-mail,
          telefone ou WhatsApp, empresa, localização e informações sobre o
          projeto, como objetivo, prazo e faixa de investimento. Usamos esses
          dados para responder ao contato, avaliar o projeto e preparar uma
          proposta a seu pedido, como procedimento preliminar à contratação.
        </p>
        <p className="mt-3">
          O site usa Vercel Web Analytics para entender o tráfego e melhorar a
          navegação. Se você escolher entrar em contato pelo WhatsApp, o serviço
          também trata dados segundo sua própria política de privacidade.
        </p>
      </section>
      <section>
        <h2>Serviços que processam dados</h2>
        <p>
          A Vercel hospeda o site e fornece métricas de navegação. As
          informações enviadas pelo formulário são encaminhadas à equipe da
          VersaVisual por e-mail, por meio do Resend.
        </p>
      </section>
      <section>
        <h2>Conservação dos dados</h2>
        <p>
          Os dados são conservados pelo tempo necessário para atender à
          solicitação ou cumprir obrigações legais e exercer direitos, quando
          aplicável.
        </p>
      </section>
      <section>
        <h2>Seus direitos</h2>
        <p>
          Você pode solicitar confirmação de tratamento, acesso, correção e
          informações sobre compartilhamento. Também pode solicitar
          anonimização, bloqueio, exclusão, portabilidade ou revogação de
          consentimento, nas hipóteses previstas na LGPD.
        </p>
      </section>
    </>
  )
}

function TermsOfUse() {
  return (
    <>
      <section>
        <h2>Uso do site</h2>
        <p>
          Este site apresenta os serviços e o portfólio da VersaVisual e oferece
          canais para solicitar informações, diagnóstico visual e propostas. Use
          os formulários para contatos legítimos, com informações corretas e com
          autorização para fornecer eventuais dados de terceiros.
        </p>
      </section>
      <section>
        <h2>Propostas e contratação</h2>
        <p>
          O envio do formulário é um pedido de contato. O escopo, os valores, os
          prazos e os direitos de uso dos materiais entregues são definidos na
          proposta ou no contrato de cada projeto, conforme aceito pelas partes.
        </p>
      </section>
      <section>
        <h2>Conteúdo e direitos autorais</h2>
        <p>
          Fotografias, vídeos, textos, marcas e demais materiais do portfólio
          estão sujeitos aos direitos de seus respectivos titulares. A
          reprodução ou o uso desses materiais exige autorização quando prevista
          em lei. Você pode compartilhar links públicos para as páginas do site.
        </p>
      </section>
      <section>
        <h2>Links externos</h2>
        <p>
          Ao abrir links para plataformas de terceiros, como WhatsApp ou
          YouTube, aplicam-se os termos e as políticas da plataforma acessada.
        </p>
      </section>
    </>
  )
}
