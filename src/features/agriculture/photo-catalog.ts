import banana from './photos/banana.webp';
import ampalaya from './photos/ampalaya.webp';
import sweetPotato from './photos/sweet-potato.webp';
import rice from './photos/rice.webp';
import transplanting from './photos/rice-alt.webp';

export type AgriculturePhoto={src:string;alt:string;caption:string;width:number;height:number;credit:string;license:string;licenseUrl:string;sourceUrl:string};
function photo(src:string,width:number,height:number,credit:string,version:'3.0'|'4.0',file:string,alt:string,caption:string):AgriculturePhoto{
  return {src,width,height,credit,alt,caption,license:'CC BY-SA '+version,licenseUrl:'https://creativecommons.org/licenses/by-sa/'+version+'/',sourceUrl:'https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(file.replaceAll(' ','_'))};
}
export const covers:Partial<Record<string,AgriculturePhoto>>={
  'banana-establishment':photo(banana,780,585,'Choy4311','4.0','TADECO Banana Farm Sto. Tomas.jpg','Rows of banana plants behind a wooden fence','An established banana farm in Santo Tomas, Davao del Norte. This commercial field is not a recommended layout for a small plot.'),
  ampalaya:photo(ampalaya,780,585,'HitroMilanese','4.0','Bitter gourd- bitter melon plant.JPG','Young bitter gourd leaves growing in a clay pot','A young cultivated bitter gourd plant.'),
  'sweet-potato':photo(sweetPotato,500,667,'Aerous','4.0','Kamote or sweet potato.jpg','A pile of purple-skinned sweet potato roots','Harvested sweet potato roots (kamote).'),
  rice:photo(rice,780,585,'njanam92','3.0','Practical work in Field.jpg','Students transplant rice seedlings across a shallow flooded field','Students practicing rice transplanting in a flooded field.'),
};
export const sectionPhotos:Partial<Record<string,Partial<Record<string,AgriculturePhoto>>>>={
  rice:{'Establish seedlings':photo(transplanting,780,520,'Aminucrus (Alamin Mohammed)','4.0','Transplanting rice.jpg','A farmer bends down holding a bunch of seedlings while transplanting rice by hand','Manual rice transplanting. This image illustrates the technique, not a Philippine field or a universal spacing recommendation.')},
};
