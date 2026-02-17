<template>
  <BackOfficePageContent nomPage="Ajouter un Département">
    <template v-slot:Breadcrumb>
      <BreadcrumbClusterComponent :listeBreadcrumbs="listeBreadcrumbs" />
    </template>
    <template v-slot:MainContent>
      <div class="row">
        <div class="col-12">
          <AlertMessageComponent ref="refAlerteMessage" />
          <div v-if="alert.alertErreur" class="alert alert-danger alert-dismissible fade show" role="alert">
            {{ alert.alertErreur }}
            <button type="button" class="btn-close" @click="alert.alertErreur = ''"></button>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <h3 class="card-title">Informations du Département</h3>
        </div>
        <form @submit.prevent="saveDepartment">
          <div class="card-body">
            <div class="form-group mb-3">
              <label for="name">Nom du Département</label>
              <input
                type="text"
                class="form-control"
                id="name"
                v-model="department.name"
                required
                placeholder="Ex: Direction Technique"
              />
            </div>
            <div class="form-group mb-3">
              <label for="description">Description</label>
              <textarea
                class="form-control"
                id="description"
                v-model="department.description"
                rows="3"
                placeholder="Description du département..."
              ></textarea>
            </div>
          </div>
          <div class="card-footer">
            <button type="submit" class="btn btn-primary">Enregistrer</button>
            <router-link :to="{ name: 'department.list' }" class="btn btn-secondary ms-2">Annuler</router-link>
          </div>
        </form>
      </div>
    </template>
  </BackOfficePageContent>
</template>

<script src="./DepartmentCreate.js"></script>
