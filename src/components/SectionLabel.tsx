interface SectionLabelProps {
  label: string;
}

const SectionLabel = ({ label }: SectionLabelProps) => (
  <span className="label-caps inline-block mb-4">{label}</span>
);

export default SectionLabel;
