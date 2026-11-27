import { BlogPost } from "@/types/blog";
import { ConfigurablePriceTable } from "./ConfigurablePriceTable";

interface BlogSpecialtyPriceTablesProps {
  post: BlogPost;
  pricingNum?: number;
}

export function BlogSpecialtyPriceTables({
  post,
  pricingNum,
}: BlogSpecialtyPriceTablesProps) {
  return (
    <>
      {post.dentalProcedurePricingBn && (
        <ConfigurablePriceTable
          specialtyKey="dental"
          title={post.dentalProcedurePricingBn.titleBn}
          subtitle={post.dentalProcedurePricingBn.subtitleBn}
          items={post.dentalProcedurePricingBn.procedures}
          pricingNum={pricingNum}
        />
      )}
      {post.physiotherapyTreatmentPricingBn && (
        <ConfigurablePriceTable
          specialtyKey="physiotherapy"
          title={post.physiotherapyTreatmentPricingBn.titleBn}
          subtitle={post.physiotherapyTreatmentPricingBn.subtitleBn}
          items={post.physiotherapyTreatmentPricingBn.treatments}
          pricingNum={pricingNum}
        />
      )}
      {post.maternityCarePricingBn && (
        <ConfigurablePriceTable
          specialtyKey="maternity"
          title={post.maternityCarePricingBn.titleBn}
          subtitle={post.maternityCarePricingBn.subtitleBn}
          items={post.maternityCarePricingBn.packages}
          pricingNum={pricingNum}
        />
      )}
      {post.cardiacCarePricingBn && (
        <ConfigurablePriceTable
          specialtyKey="cardiac"
          title={post.cardiacCarePricingBn.titleBn}
          subtitle={post.cardiacCarePricingBn.subtitleBn}
          items={post.cardiacCarePricingBn.packages}
          pricingNum={pricingNum}
        />
      )}
      {post.kidneyCarePricingBn && (
        <ConfigurablePriceTable
          specialtyKey="kidney"
          title={post.kidneyCarePricingBn.titleBn}
          subtitle={post.kidneyCarePricingBn.subtitleBn}
          items={post.kidneyCarePricingBn.packages}
          pricingNum={pricingNum}
        />
      )}
      {post.pediatricCarePricingBn && (
        <ConfigurablePriceTable
          specialtyKey="pediatric"
          title={post.pediatricCarePricingBn.titleBn}
          subtitle={post.pediatricCarePricingBn.subtitleBn}
          items={post.pediatricCarePricingBn.packages}
          pricingNum={pricingNum}
        />
      )}
      {post.skinCarePricingBn && (
        <ConfigurablePriceTable
          specialtyKey="skin"
          title={post.skinCarePricingBn.titleBn}
          subtitle={post.skinCarePricingBn.subtitleBn}
          items={post.skinCarePricingBn.packages}
          pricingNum={pricingNum}
        />
      )}
      {post.eyeCarePricingBn && (
        <ConfigurablePriceTable
          specialtyKey="eye"
          title={post.eyeCarePricingBn.titleBn}
          subtitle={post.eyeCarePricingBn.subtitleBn}
          items={post.eyeCarePricingBn.packages}
          pricingNum={pricingNum}
        />
      )}
      {post.orthopedicCarePricingBn && (
        <ConfigurablePriceTable
          specialtyKey="orthopedic"
          title={post.orthopedicCarePricingBn.titleBn}
          subtitle={post.orthopedicCarePricingBn.subtitleBn}
          items={post.orthopedicCarePricingBn.packages}
          pricingNum={pricingNum}
        />
      )}
      {post.entCarePricingBn && (
        <ConfigurablePriceTable
          specialtyKey="ent"
          title={post.entCarePricingBn.titleBn}
          subtitle={post.entCarePricingBn.subtitleBn}
          items={post.entCarePricingBn.packages}
          pricingNum={pricingNum}
        />
      )}
      {post.surgicalCarePricingBn && (
        <ConfigurablePriceTable
          specialtyKey="surgery"
          title={post.surgicalCarePricingBn.titleBn}
          subtitle={post.surgicalCarePricingBn.subtitleBn}
          items={post.surgicalCarePricingBn.packages}
          pricingNum={pricingNum}
        />
      )}
      {post.neurologyCarePricingBn && (
        <ConfigurablePriceTable
          specialtyKey="neurology"
          title={post.neurologyCarePricingBn.titleBn}
          subtitle={post.neurologyCarePricingBn.subtitleBn}
          items={post.neurologyCarePricingBn.packages}
          pricingNum={pricingNum}
        />
      )}
      {post.diabetesCarePricingBn && (
        <ConfigurablePriceTable
          specialtyKey="diabetes"
          title={post.diabetesCarePricingBn.titleBn}
          subtitle={post.diabetesCarePricingBn.subtitleBn}
          items={post.diabetesCarePricingBn.packages}
          pricingNum={pricingNum}
        />
      )}
      {post.psychiatryCarePricingBn && (
        <ConfigurablePriceTable
          specialtyKey="psychiatry"
          title={post.psychiatryCarePricingBn.titleBn}
          subtitle={post.psychiatryCarePricingBn.subtitleBn}
          items={post.psychiatryCarePricingBn.packages}
          pricingNum={pricingNum}
        />
      )}
      {post.sadarHospitalPricingBn && (
        <ConfigurablePriceTable
          specialtyKey="sadarHospital"
          title={post.sadarHospitalPricingBn.titleBn}
          subtitle={post.sadarHospitalPricingBn.subtitleBn}
          items={post.sadarHospitalPricingBn.packages}
          pricingNum={pricingNum}
        />
      )}
      {post.diabeticHospitalPricingBn && (
        <ConfigurablePriceTable
          specialtyKey="diabeticHospital"
          title={post.diabeticHospitalPricingBn.titleBn}
          subtitle={post.diabeticHospitalPricingBn.subtitleBn}
          items={post.diabeticHospitalPricingBn.packages}
          pricingNum={pricingNum}
        />
      )}
      {post.upazilaCarePricingBn && (
        <ConfigurablePriceTable
          specialtyKey="upazila"
          title={post.upazilaCarePricingBn.titleBn}
          subtitle={post.upazilaCarePricingBn.subtitleBn}
          items={post.upazilaCarePricingBn.packages}
          pricingNum={pricingNum}
        />
      )}
      {post.criticalCarePricingBn && (
        <ConfigurablePriceTable
          specialtyKey="criticalCare"
          title={post.criticalCarePricingBn.titleBn}
          subtitle={post.criticalCarePricingBn.subtitleBn}
          items={post.criticalCarePricingBn.packages}
          pricingNum={pricingNum}
        />
      )}
      {post.strokeCardiacPricingBn && (
        <ConfigurablePriceTable
          specialtyKey="strokeCardiac"
          title={post.strokeCardiacPricingBn.titleBn}
          subtitle={post.strokeCardiacPricingBn.subtitleBn}
          items={post.strokeCardiacPricingBn.packages}
          pricingNum={pricingNum}
        />
      )}
      {post.homeCarePricingBn && (
        <ConfigurablePriceTable
          specialtyKey="homeCare"
          title={post.homeCarePricingBn.titleBn}
          subtitle={post.homeCarePricingBn.subtitleBn}
          items={post.homeCarePricingBn.packages}
          pricingNum={pricingNum}
        />
      )}
      {post.oxygenPricingBn && (
        <ConfigurablePriceTable
          specialtyKey="oxygen"
          title={post.oxygenPricingBn.titleBn}
          subtitle={post.oxygenPricingBn.subtitleBn}
          items={post.oxygenPricingBn.packages}
          pricingNum={pricingNum}
        />
      )}
      {post.dengueTyphoidPricingBn && (
        <ConfigurablePriceTable
          specialtyKey="dengueTyphoid"
          title={post.dengueTyphoidPricingBn.titleBn}
          subtitle={post.dengueTyphoidPricingBn.subtitleBn}
          items={post.dengueTyphoidPricingBn.packages}
          pricingNum={pricingNum}
        />
      )}
    </>
  );
}
