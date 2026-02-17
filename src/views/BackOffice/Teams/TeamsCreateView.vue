<template>
  <BackOfficePageContent nomPage="Ajouter une équipe">
    <template v-slot:Breadcrumb>
      <BreadcrumbClusterComponent :listeBreadcrumbs="listeBreadcrumbs" />
    </template>
    <template v-slot:MainContent>
      <div class="row">
        <div class="col-12">
          <AlertMessageComponent ref="refAlerteMessage" />
        </div>
      </div>

      <div class="card">
        <div class="card-header border-transparent">
          <h3 class="card-title"></h3>
        </div>
        <div class="card-body">
          <form @submit.prevent="bdObjetSave">
            <div class="row">
              <div class="col-md-12">
                <div class="form-group">
                  <AgBaseInputTextComponent
                    nom="name"
                    label="Nom de l'équipe"
                    :required="true"
                    v-model="bdObjet.name"
                  />
                </div>
              </div>
               <div class="col-md-12">
                <div class="form-group">
                  <label for="department_id"
                    >Département <span class="text-danger">*</span>
                  </label>
                  <select
                    required
                    name="department_id"
                    id=""
                    class="form-control"
                    v-model="bdObjet.department_id"
                  >
                    <option
                      v-for="(dept, index) in departments"
                      :key="index"
                      :value="dept.id"
                    >
                      {{ dept.name }}
                    </option>
                  </select>
                </div>
              </div>
              <!-- <div class="col-md-12">
                <div class="form-group">
                  <label for="project_id"
                    >Projet
                  </label>
                  <select
                    name="project_id"
                    id=""
                    class="form-control"
                    v-model="bdObjet.project_id"
                  >
                    <option value="">-- Aucun projet --</option>
                    <option
                      v-for="(project, index) in projects"
                      :key="index"
                      :value="project.id"
                    >
                      {{ project.name }}
                    </option>
                  </select>
                </div>
              </div> -->
            </div>
            <AgBaseButtonSubmitComponent
              buttonText="Enregistrer"
              :loading="loading"
            />

            <router-link
              :to="{
                name: 'team.list',
              }"
            >
              <div class="btn btn-danger ml-2 mt-3 p-2">Annuler</div>
            </router-link>
          </form>
        </div>
      </div>
    </template>
    <template v-slot:ControlSidebar> </template>
  </BackOfficePageContent>
</template>
<script>
import ProjectDataService from "@/services/BackOffice/Project/ProjectDataService";
import TeamDataService from "@/services/BackOffice/Team/TeamDataService";
import DepartmentDataService from "@/services/BackOffice/Department/DepartmentDataService";
import AlertMessageComponent from "@/components/Alert/AlertMessageComponent.vue";
import BackOfficePageContent from "@/components/Slot/BackOfficeLayoutClusterSlot.vue";
import AgBaseInputTextComponent from "@/components/Form/Field/AgBaseInputTextComponent.vue";
import AgBaseButtonSubmitComponent from "@/components/Form/Button/AgBaseButtonSubmitComponent.vue";
import BreadcrumbClusterComponent from "@/components/Layout/BackOffice/BreadcrumbClusterComponent.vue";

export default {
  name: "TeamsCreate",
  components: {
    AlertMessageComponent,
    BackOfficePageContent,
    AgBaseInputTextComponent,
    AgBaseButtonSubmitComponent,
    BreadcrumbClusterComponent,
  },
  data() {
    return {
      bdObjet: {},
      projects: [],
      departments: [],
      loading: false,
      selectOptionItemsEtapeBase: [],
      listeBreadcrumbs: [
        { texte: "Tableau de bord", nomRoute: "dashboard", parametres: {} },
        { texte: "Équipes", nomRoute: "team.list", parametres: {} },
        { texte: "Ajouter", nomRoute: "", parametres: {} },
      ],
    };
  },
  methods: {
    obtenirListe() {
      ProjectDataService.getAll()
        .then((response) => {
          this.projects = response.data.projects;
          if (this.projects.length > 0) {
            this.bdObjet.project_id = this.projects[0].id;
          }
        })
        .catch((e) => {});

      DepartmentDataService.getAll()
        .then((response) => {
          this.departments = response.data.departments || response.data;
          if (this.departments.length > 0) {
            this.bdObjet.department_id = this.departments[0].id;
          }
        })
        .catch((e) => {});
    },
    bdObjetSave() {
      this.loading = true;

      TeamDataService.create(this.bdObjet)
        .then((response) => {
          // this.bdObjet.id = response.data.data.id;
          this.loading = false;
          this.$router.push({
            name: "team.list",
            query: { alertSucces: "Équipe ajoutée avec succès" },
          });
        })
        .catch((err) => {
          this.loading = false;

          this.$refs.refAlerteMessage.setAlerteMessageErreur(
            "Erreur lors de l'ajout du département !"
          );
        });
    },
  },
  mounted() {
    this.obtenirListe();
  },
};
</script>
