import { Hero } from '@/components/hero'
import { TrustStrip } from '@/components/trust-strip'
import { CasosGrid } from '@/components/casos-grid'
import { WorkflowCanvas } from '@/components/workflow-canvas'
import { ParaQuien } from '@/components/para-quien'
import { Comparativa } from '@/components/comparativa'
import { Manifiesto } from '@/components/manifiesto'
import { StackMarquee } from '@/components/stack-marquee'
import { FAQ } from '@/components/faq'
import { CtaFinal } from '@/components/cta-final'

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <CasosGrid />
      <WorkflowCanvas />
      <ParaQuien />
      <Comparativa />
      <Manifiesto />
      <StackMarquee />
      <FAQ />
      <CtaFinal />
    </>
  )
}
