import { Component } from '@angular/core';
import { 
  IonAlert, IonBadge, IonBreadcrumbs, IonBreadcrumb, IonButton, IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, 
  IonCheckbox, IonChip, IonContent, IonDatetime, IonFab, IonFabButton, IonFabList, IonGrid, IonRow, IonCol, IonIcon, 
  IonInfiniteScroll, IonInfiniteScrollContent, IonInput, IonItem, IonList, IonAvatar, IonThumbnail, IonImg, 
  IonModal, IonPopover, IonProgressBar, IonSpinner, IonRadio, IonRadioGroup, IonRange, 
  IonRefresher, IonRefresherContent, IonReorder, IonReorderGroup, IonSearchbar, IonSegment, IonSegmentButton, IonSelect, IonSelectOption, 
  IonToast, IonToggle, IonToolbar, IonHeader, IonTitle, IonLabel, IonText, IonNote, IonButtons, IonItemDivider
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { 
  add, share, logoVimeo, logoFacebook, logoInstagram, logoTwitter, settings, 
  home, star, informationCircle, person 
} from 'ionicons/icons';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  imports: [
    IonAlert, IonBadge, IonBreadcrumbs, IonBreadcrumb, IonButton, IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, 
    IonCheckbox, IonChip, IonContent, IonDatetime, IonFab, IonFabButton, IonFabList, IonGrid, IonRow, IonCol, IonIcon, 
    IonInfiniteScroll, IonInfiniteScrollContent, IonInput, IonItem, IonList, IonAvatar, IonThumbnail, IonImg, 
    IonModal, IonPopover, IonProgressBar, IonSpinner, IonRadio, IonRadioGroup, IonRange, 
    IonRefresher, IonRefresherContent, IonReorder, IonReorderGroup, IonSearchbar, IonSegment, IonSegmentButton, IonSelect, IonSelectOption, 
    IonToast, IonToggle, IonToolbar, IonHeader, IonTitle, IonLabel, IonText, IonNote, IonButtons, IonItemDivider
  ],
})
export class Tab1Page {
  alertButtons = ['OK'];
  toastButtons = ['Dismiss'];
  
  constructor() {
    addIcons({ add, share, logoVimeo, logoFacebook, logoInstagram, logoTwitter, settings, home, star, informationCircle, person });
  }

  handleRefresh(event: any) {
    setTimeout(() => {
      event.target.complete();
    }, 2000);
  }

  handleReorder(ev: CustomEvent) {
    ev.detail.complete();
  }
}
