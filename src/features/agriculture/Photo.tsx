import {covers,sectionPhotos,type AgriculturePhoto} from './photo-catalog';

export function agricultureCover(id:string):AgriculturePhoto|undefined {return covers[id];}
export function agricultureStep(id:string,title:string):AgriculturePhoto|undefined {return sectionPhotos[id]?.[title];}

export function AgriculturePhotoFigure({photo}:{photo:AgriculturePhoto}) {
  return <figure className="agriculture-photo">
    <img src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} decoding="async"/>
    <figcaption>{photo.caption} <span>Photo: {photo.credit} · <a href={photo.licenseUrl} target="_blank" rel="noreferrer">{photo.license}</a> · <a href={photo.sourceUrl} target="_blank" rel="noreferrer">Original</a>. Resized for offline use.</span></figcaption>
  </figure>;
}
