<script lang="ts">
    import SecurityRules from "./SecurityRules/SecurityRules.svelte";
    import ReplicasRules from "./ReplicasRules/ReplicasRules.svelte";
	import DistancesRules from "./DistancesRules/DistancesRules.svelte";
	import NotesInterestRules from "./NotesInterest/NotesInterestRules.svelte";    
	import FpsJulios from "./FpsJulios.svelte";
	import Flag from "$lib/components/icons/Flag.svelte";
	import Location from "$lib/components/icons/Location.svelte";
	import InterestIcon from "$lib/components/icons/InterestIcon.svelte";
	import ReplicasIcon from "$lib/components/icons/ReplicasIcon.svelte";


 function downloadFile(){
    const link = document.createElement('a');
    link.href = 'files/Asociación de  Airsoft del Atlántico.pdf';
    link.download = 'Asociación de  Airsoft del Atlántico.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}


    let isOpen = $state(false);

    function toggleSection() {
       isOpen = !isOpen;
    }
</script>

<!-- Tabla de equivalencias fps -->
 
<FpsJulios />

{#if isOpen}
<div  class="flex flex-col justify-center items-center w-full lg:max-w-full p-8 rounded-xl gap-8 text-center {isOpen ? ' block' : ' hidden'}">
    <img src="/images/logo.png" alt="Logotipo de la Asociación de Airsoft del Atlántico" class="w-32 h-32 mx-auto mb-4"/>
    <button class="btn-secondary self-center" onclick={toggleSection}>OCULTAR REGLAS</button>

    <h2 class="text-2xl font-bold text-center text-neutral-200 mb-4">REGLAS DE LA ASOCIACIÓN DE AIRSOFT DEL ATLÁNTICO</h2>
    
    <!-- Sección Seguridad -->
    <section class="w-full max-w-3xl">
        <h2 class="text-xl font-bold gap-2 text-red-400 mb-4 flex items-center justify-center">
            <Flag class='text-red-400'/>
            SEGURIDAD
        </h2>
        <div class="space-y-3">
            <SecurityRules />
        </div>
    </section>

    <!-- Sección Réplicas -->
    <section class="w-full max-w-3xl">
        <h2 class="text-xl font-bold gap-2 text-[#00ACC9] mb-4 flex items-center justify-center">
            <ReplicasIcon />
            RÉPLICAS
        </h2>
        <div class="space-y-3">
            <ReplicasRules />
        </div>
    </section>

    <!-- Sección Distancias -->
    <section class="w-full max-w-3xl">
        <h2 class="text-xl font-bold gap-2 text-green-400 mb-4 flex items-center justify-center">
            <Location class="text-green-400" />
            DISTANCIAS
        </h2>
        <div class="space-y-3">
          <DistancesRules />
        </div>
    </section>

    <!-- Sección Notas de Interés -->
    <section class="w-full max-w-3xl">
        <h2 class="text-xl font-bold gap-2 text-purple-400 mb-4 flex items-center justify-center">
            <InterestIcon />
            NOTAS DE INTERÉS
        </h2>
        <div class="space-y-3">
            <NotesInterestRules />
        </div>
    </section>

    <!-- Footer -->
    <div class="mt-8 w-full max-w-3xl p-6 bg-cyan-500/10 rounded-lg border-l-4 border-[#00ACC9]">
        <p class="text-neutral-200">
            Cualquier duda, sugerencia o idea es bienvenida, ponte en contacto con nosotros en el apartado 
        </p>
        <a href="#contact" class="text-[#00ACC9] ">CONTACTO</a>🫡
    </div>
    <button onclick={toggleSection} class="btn-secondary"><a href="#rules" class="flex w-full justify-center" aria-label="ocultar reglas">OCULTAR REGLAS</a></button>
    <button onclick={downloadFile} class="btn-primary">DESCARGAR REGLAS</button>
    

</div>
{:else} 

<div class="flex flex-col items-center p-10 text-center">
    <div class="mt-4 p-4 bg-neutral-900 rounded-lg">   <p class="text-neutral-200">Las reglas están ocultas.</p></div>
    <button class="btn-primary mt-4 self-center" onclick={toggleSection}>Mostrar Reglas</button>
</div>

{/if}