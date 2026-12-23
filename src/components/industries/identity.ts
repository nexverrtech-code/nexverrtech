/** Each industry's place within Soft Aurora: a ground and a deeper partner. */
export interface IndustryIdentity {
  ground: string;
  line: string;
}

const lavender = '#EEE9FF';
const powder = '#E3F1FF';
const blush = '#FFE8F1';
const mint = '#DDF7EF';

export const industryIdentity: Record<string, IndustryIdentity> = {
  'textile-garments': { ground: blush, line: '#A8356C' },
  manufacturing: { ground: powder, line: '#2B5C99' },
  agriculture: { ground: mint, line: '#1F6E55' },
  restaurants: { ground: '#FFEDE3', line: '#A64B1E' },
  retail: { ground: lavender, line: '#5A3CC9' },
  healthcare: { ground: '#E0F5F7', line: '#1B6A76' },
  education: { ground: '#F0EEFF', line: '#4A48B5' },
  'real-estate': { ground: '#F4EFE6', line: '#7A5A22' },
  automotive: { ground: '#E8ECF6', line: '#3B4A78' },
  fitness: { ground: '#FFEAEA', line: '#A93A45' },
  photography: { ground: '#F3EAFB', line: '#7A3A9E' },
  ecommerce: { ground: '#E6EEFF', line: '#3451B8' },
  logistics: { ground: '#E4F4EC', line: '#256B4B' },
  'wholesale-distribution': { ground: '#FBF0DF', line: '#855510' },
  'professional-services': { ground: '#EAEDF3', line: '#46506B' },
  finance: { ground: '#E5F3F0', line: '#23635A' },
};

/** Display order: the sectors nearest to home first. */
export const industryOrder = Object.keys(industryIdentity);
