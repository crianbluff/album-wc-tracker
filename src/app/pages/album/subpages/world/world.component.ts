import { AfterViewInit, Component } from '@angular/core';
import * as Cesium from 'cesium';

interface HoverEntity extends Cesium.Entity {
  originalMaterial?: Cesium.MaterialProperty;
}

@Component({
  selector: 'world',
  templateUrl: './world.component.html',
  styleUrls: ['./world.component.css'],
})
export class WorldComponent implements AfterViewInit {
  viewer!: Cesium.Viewer;

  selectedCountry: any = null;

  hoveredEntity: HoverEntity | null = null;

  // Material reutilizable para hover
  hoverMaterial = new Cesium.ColorMaterialProperty(Cesium.Color.YELLOW.withAlpha(0.8));

  async ngAfterViewInit(): Promise<void> {
    // Cesium assets
    (window as any).CESIUM_BASE_URL = '/assets/cesium';

    // Token
    Cesium.Ion.defaultAccessToken = 'TU_TOKEN';

    // Viewer
    this.viewer = new Cesium.Viewer('cesiumContainer', {
      animation: false,
      timeline: false,
      baseLayerPicker: true,

      infoBox: false,
      selectionIndicator: false,
    });

    // Cargar países
    await this.loadCountries();

    // Eventos
    this.setupHover();

    this.setupClick();

    // Cámara inicial
    this.viewer.camera.flyTo({
      destination: Cesium.Cartesian3.fromDegrees(0, 20, 25000000),
    });
  }

  async loadCountries(): Promise<void> {
    try {
      const dataSource = await Cesium.GeoJsonDataSource.load('assets/json/all-countries.geojson', {
        stroke: Cesium.Color.WHITE,
        strokeWidth: 1,

        // IMPORTANTE:
        // NO usar clampToGround
        fill: Cesium.Color.BLUE.withAlpha(0.4),
      });

      this.viewer.dataSources.add(dataSource);

      const entities = dataSource.entities.values;

      entities.forEach(entity => {
        const polygon = entity.polygon;

        if (polygon) {
          // Color aleatorio
          polygon.material = new Cesium.ColorMaterialProperty(
            Cesium.Color.fromRandom({
              alpha: 0.5,
            })
          );

          // Bordes
          polygon.outline = new Cesium.ConstantProperty(true);

          polygon.outlineColor = new Cesium.ConstantProperty(Cesium.Color.BLACK);
        }
      });
    } catch (error) {
      console.error('Error cargando GeoJSON', error);
    }
  }

  setupHover(): void {
    const handler = new Cesium.ScreenSpaceEventHandler(this.viewer.scene.canvas);

    handler.setInputAction((movement: any) => {
      const pickedObject = this.viewer.scene.pick(movement.endPosition);

      // Restaurar hover anterior
      if (this.hoveredEntity && this.hoveredEntity.polygon && this.hoveredEntity.originalMaterial) {
        this.hoveredEntity.polygon.material = this.hoveredEntity.originalMaterial;

        this.hoveredEntity = null;
      }

      // Nada seleccionado
      if (!Cesium.defined(pickedObject) || !pickedObject.id) {
        // this.viewer.container.style.cursor =
        //   'default';

        return;
      }

      const entity = pickedObject.id as HoverEntity;

      // Validar polygon
      if (!entity.polygon) {
        // this.viewer.container.style.cursor =
        //   'default';

        return;
      }

      // Guardar material original SOLO UNA VEZ
      if (!entity.originalMaterial) {
        entity.originalMaterial = entity.polygon.material;
      }

      // Aplicar hover
      entity.polygon.material = this.hoverMaterial;

      this.hoveredEntity = entity;

      // Cursor pointer
      // this.viewer.container.style.cursor =
      //   'pointer';
    }, Cesium.ScreenSpaceEventType.MOUSE_MOVE);
  }

  setupClick(): void {
    const handler = new Cesium.ScreenSpaceEventHandler(this.viewer.scene.canvas);

    handler.setInputAction(async (click: any) => {
      const pickedObject = this.viewer.scene.pick(click.position);

      if (!Cesium.defined(pickedObject) || !pickedObject.id) {
        return;
      }

      const entity = pickedObject.id as Cesium.Entity;

      // const countryName =
      //   entity.properties?.ADMIN?.getValue();

      // if (!countryName) {
      //   return;
      // }

      // console.log('Click:', countryName);

      try {
        // const response =
        //   await fetch(
        //     `https://restcountries.com/v3.1/name/${countryName}`
        //   );

        // const data =
        //   await response.json();

        // const country = data[0];

        this.selectedCountry = {
          name: 'x',
          // country.name?.common,

          capital: '',
          // country.capital?.[0],

          population: 'x',
          // country.population?.toLocaleString(),

          region: '',
          // country.region,

          flag: '',
          // country.flags?.png
        };

        // Zoom al país
        this.viewer.flyTo(entity);
      } catch (error) {
        console.error('Error obteniendo país', error);
      }
    }, Cesium.ScreenSpaceEventType.LEFT_CLICK);
  }
}
