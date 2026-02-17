<template>
  <!-- Main Sidebar Container -->
  <!-- <div class="sidebar-mini"> -->
  <aside class="main-sidebar sidebar-dark-akgblue elevation-4">
    <!-- Brand Logo -->
    <router-link :to="{ name: 'pages.accueil' }" class="brand-link">
      <img
        src="@/assets/images/elements/akasiw.png"
        alt="Logo"
        class="brand-image"
      />
      <span class="brand-text text-white">Akasi Intranet</span>
    </router-link>

    <!-- Sidebar -->
    <div class="sidebar">
      <!-- Sidebar user panel (optional) -->
      <div class="user-panel mt-3 pb-3 mb-3 d-flex">
        <div class="image">
          <font-awesome-icon
            icon="user"
            class="fa-2xl text-white"
            alt="Photo User"
          />
        </div>
        <div class="info text-capitalize">
          <router-link :to="{ name: 'profil.show' }" class="d-block text-white">
            {{ currentUser.user.firstname }} {{ currentUser.user.lastname }}
          </router-link>
        </div>
      </div>

      <!-- Sidebar Menu -->
      <nav class="mt-2">
        <ul
          class="nav nav-pills nav-sidebar flex-column"
          data-widget="treeview"
          role="menu"
          data-accordion="false"
        >
          <!-- Add icons to the links using the .nav-icon class
                        with font-awesome or any other icon font library -->
          <li class="nav-item">
            <router-link :to="{ name: 'dashboard' }" class="nav-link">
              <font-awesome-icon icon="gauge" class="nav-icon text-white" />
              <p class="text-white">
                Tableau de bord
                <!-- Dashboard -->
              </p>
            </router-link>
          </li>
          <li class="nav-item nav-item-parent" :class="{ 'menu-open': isMenuOpen('reports') }">
            <a href="javascript:void(0)" @click.prevent="toggleMenu('reports')" class="nav-link nav-link-parent">
              <font-awesome-icon
                icon="file-prescription"
                class="nav-icon text-white"
              />
              <p class="text-white">
                Rapports Hebdomadaires
                <font-awesome-icon icon="angle-left" class="right" />
              </p>
            </a>
            <ul class="nav nav-treeview">
              <li class="nav-item">
                <router-link
                  v-if="role != 'DG'"
                  :to="{
                    name: 'report.create',
                  }"
                  class="nav-link ms-3"
                >
                  <font-awesome-icon
                    icon="circle-plus"
                    class="nav-icon text-white"
                  />
                  <p class="text-white">Ajouter</p>
                </router-link>
              </li>
              <li class="nav-item">
                <router-link
                  :to="{
                    name: 'report.list',
                  }"
                  class="nav-link ms-3"
                >
                  <font-awesome-icon icon="list" class="nav-icon text-white" />
                  <p class="text-white">Liste</p>
                </router-link>
              </li>
            </ul>
          </li>
          <li class="nav-item nav-item-parent" :class="{ 'menu-open': isMenuOpen('requests') }">
            <a href="javascript:void(0)" @click.prevent="toggleMenu('requests')" class="nav-link nav-link-parent">
              <font-awesome-icon
                icon="hourglass-start"
                class="nav-icon text-white"
              />
              <p class="text-white">
                Mes Demandes
                <!--  MyRequest -->
                <font-awesome-icon icon="angle-left" class="right" />
              </p>
            </a>
            <ul class="nav nav-treeview">
              <li class="nav-item">
                <router-link
                  v-if="role != 'DG'"
                  :to="{ name: 'request.create' }"
                  class="nav-link ms-3"
                >
                  <font-awesome-icon
                    icon="circle-plus"
                    class="nav-icon text-white"
                  />
                  <p class="text-white">Ajouter</p>
                </router-link>
              </li>
              <li class="nav-item">
                <router-link
                  :to="{ name: 'request.list' }"
                  class="nav-link ms-3"
                >
                  <font-awesome-icon icon="list" class="nav-icon text-white" />
                  <p class="text-white">Liste</p>
                </router-link>
              </li>
            </ul>
          </li>
          <li class="nav-item nav-item-parent" v-if="role == 'DG'" :class="{ 'menu-open': isMenuOpen('users') }">
            <a href="javascript:void(0)" @click.prevent="toggleMenu('users')" class="nav-link nav-link-parent">
              <font-awesome-icon icon="users" class="nav-icon text-white" />
              <p class="text-white">
                Utilisateurs
                <font-awesome-icon icon="angle-left" class="right" />
              </p>
            </a>
            <ul class="nav nav-treeview">
              <li class="nav-item">
                <router-link
                  :to="{ name: 'user.create' }"
                  class="nav-link ms-3"
                  v-if="role == 'DG'"
                >
                  <font-awesome-icon
                    icon="circle-plus"
                    class="nav-icon text-white"
                  />
                  <p class="text-white">Ajouter</p>
                </router-link>
              </li>
              <li class="nav-item">
                <router-link :to="{ name: 'user.list' }" class="nav-link ms-3">
                  <font-awesome-icon icon="list" class="nav-icon text-white" />
                  <p class="text-white">Liste</p>
                </router-link>
              </li>
              <li class="nav-item">
                <router-link :to="{ name: 'user.desactivated' }" class="nav-link ms-3">
                  <font-awesome-icon icon="user-slash" class="nav-icon text-white" />
                  <p class="text-white">Comptes désactivés</p>
                </router-link>
              </li>
            </ul>
          </li>
          <li class="nav-item nav-item-parent" :class="{ 'menu-open': isMenuOpen('departments') }">
            <a href="javascript:void(0)" @click.prevent="toggleMenu('departments')" class="nav-link nav-link-parent">
              <font-awesome-icon icon="building" class="nav-icon text-white" />
              <p class="text-white">
                Départements
                <font-awesome-icon icon="angle-left" class="right" />
              </p>
            </a>
            <ul class="nav nav-treeview">
              <li class="nav-item">
                <router-link
                  :to="{ name: 'department.create' }"
                  class="nav-link ms-3"
                  v-if="role == 'DG'"
                >
                  <font-awesome-icon
                    icon="circle-plus"
                    class="nav-icon text-white"
                  />
                  <p class="text-white">Ajouter</p>
                </router-link>
              </li>
              <li class="nav-item">
                <router-link :to="{ name: 'department.list' }" class="nav-link ms-3">
                  <font-awesome-icon icon="list" class="nav-icon text-white" />
                  <p class="text-white">Liste</p>
                </router-link>
              </li>
            </ul>
          </li>
          <li class="nav-item nav-item-parent" :class="{ 'menu-open': isMenuOpen('teams') }">
            <a href="javascript:void(0)" @click.prevent="toggleMenu('teams')" class="nav-link nav-link-parent">
              <font-awesome-icon
                icon="people-group"
                class="nav-icon text-white"
              />
              <p class="text-white">
                Équipes
                <font-awesome-icon icon="angle-left" class="right" />
              </p>
            </a>
            <ul class="nav nav-treeview">
              <li class="nav-item">
                <router-link
                  :to="{ name: 'team.create' }"
                  class="nav-link ms-3"
                  v-if="role == 'DG'"
                >
                  <font-awesome-icon
                    icon="circle-plus"
                    class="nav-icon text-white"
                  />
                  <p class="text-white">Ajouter</p>
                </router-link>
              </li>
              <li class="nav-item">
                <router-link :to="{ name: 'team.list' }" class="nav-link ms-3">
                  <font-awesome-icon icon="list" class="nav-icon text-white" />
                  <p class="text-white">Liste</p>
                </router-link>
              </li>
            </ul>
          </li>

          <li class="nav-item nav-item-parent" :class="{ 'menu-open': isMenuOpen('projects') }">
            <a href="javascript:void(0)" @click.prevent="toggleMenu('projects')" class="nav-link nav-link-parent">
              <font-awesome-icon
                icon="lightbulb"
                class="nav-icon text-white"
              />
              <p class="text-white">
                Projets
                <font-awesome-icon icon="angle-left" class="right" />
              </p>
            </a>
            <ul class="nav nav-treeview">
              <li class="nav-item">
                <router-link
                  :to="{ name: 'project.create' }"
                  class="nav-link ms-3"
                  v-if="role == 'DG'"
                >
                  <font-awesome-icon
                    icon="circle-plus"
                    class="nav-icon text-white"
                  />
                  <p class="text-white">Ajouter</p>
                </router-link>
              </li>
              <li class="nav-item">
                <router-link
                  :to="{ name: 'project.list' }"
                  class="nav-link ms-3"
                >
                  <font-awesome-icon icon="list" class="nav-icon text-white" />
                  <p class="text-white">Liste</p>
                </router-link>
              </li>
            </ul>
          </li>
          <li class="nav-item">
            <a
              href="javascript:void(0)"
              class="nav-link nav-link-parent"
              data-bs-toggle="modal"
              data-bs-target="#confirmerDeconnexionModale"
            >
              <font-awesome-icon
                icon="power-off"
                class="nav-icon text-danger"
              />
              <p class="text-white">Logout</p>
            </a>
          </li>
        </ul>
      </nav>
      <!-- /.sidebar-menu -->
    </div>
    <!-- /.sidebar -->
  </aside>
  <!-- </div> -->

  <ConfirmerDeconnexionModaleComponent
    ref="refAfficherDeconnexionModale"
    :logout="logout"
  />
</template>

<script>
import ConfirmerDeconnexionModaleComponent from "@/components/Modale/ConfirmerDeconnexionModaleComponent.vue";
import UserService from "@/services/user.service";
export default {
  components: {
    ConfirmerDeconnexionModaleComponent,
  },
  data() {
    return {
      currentUser: UserService.currentUser(),
      role: UserService.currentUser().user.title,
      openMenus: [],
    };
  },
  methods: {
    isMenuOpen(menu) {
      return this.openMenus.includes(menu);
    },
    toggleMenu(menu) {
      const index = this.openMenus.indexOf(menu);
      if (index > -1) {
        this.openMenus.splice(index, 1);
      } else {
        // Optionnel: Fermer les autres si on veut un comportement accordéon strict géré par Vue
        // this.openMenus = [menu]; 
        this.openMenus.push(menu);
      }
    },
    logout() {
      this.$refs.refAfficherDeconnexionModale.fermerModale();
      this.$store.dispatch("auth/logout");
      this.$router.push({ name: "auth.login" });
    },
  },
  mounted() {
    //Persister le menu cliqué
    var params = document.location.pathname;
    params = params.toLowerCase();
    // On laisse AdminLTE gérer le Treeview via les attributs data-widget
    // L'initialisation manuelle ici peut causer des doubles clics/conflits
    
    document.body.classList.add('layout-navbar-fixed', 'layout-fixed', 'sidebar-mini')


    if (params != "/") {
      $(".nav-sidebar li a").each((i, el) => {
        let url = $(el).attr("href");
        if (url != undefined) {
          if (url == "" || url == "#" || url.includes("javascript:void(0)")) {
            return true;
          }
          url = url.toLowerCase();
          if (url.indexOf(params) > -1) {
            $(el).addClass("active");
            // Identification du menu parent pour l'ouvrir dans Vue
            const parentLi = $(el).parents('li.nav-item-parent');
            if (parentLi.length > 0) {
              const menuText = parentLi.find('> a p').text().trim().toLowerCase();
              if (menuText.includes('rapports')) this.openMenus.push('reports');
              if (menuText.includes('demandes')) this.openMenus.push('requests');
              if (menuText.includes('utilisateurs')) this.openMenus.push('users');
              if (menuText.includes('départements')) this.openMenus.push('departments'); 
              if (menuText.includes('équipes')) this.openMenus.push('teams');
              if (menuText.includes('projets')) this.openMenus.push('projects');
              
              parentLi.find('> a.nav-link').addClass('active');
            }
            return false;
          }
        }
      });
    }
  },
};
</script>

<style scoped>
a.nav-link-parent:hover,
a.nav-link:hover,
li.nav-item a.router-link-active,
li.nav-item a.router-link-exact-active {
  background-color: #0c4cb4 !important;
  color: #fff !important;
}
li.menu-open > a:first-child {
  background-color: #0b3a85 !important;
}
a.nav-link-parent {
  cursor: pointer;
}
</style>
