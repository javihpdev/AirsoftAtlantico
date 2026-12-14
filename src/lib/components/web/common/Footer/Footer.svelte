<script lang="ts">

    let yearCopyright = new Date().getFullYear();

</script>


<footer
    class="flex flex-col md:flex-row bg-gray-900 p-6 justify-center gap-10 items-center text-center text-white"
>
    <div class="flex flex-col gap-2 text-lg">
        <p class="text-4xl">SOPORTE</p>

        <a
            href="/PrivacyPolicy"
            class="text-gray-400 hover:text-white text-xl underline"
        >
            Política de privacidad
        </a>

        <a
            href="/TermsOfUse"
            class="text-gray-400 hover:text-white text-xl underline"
        >
            Aviso legal
        </a>

        <a href="/CookiePolicy" class="text-gray-400 hover:text-white text-xl underline">
            Política de cookies
        </a>

    </div>

    <span class="bg-gray-200 md:w-0.5 md:h-50 w-full h-0.5 self-stretch"></span>

    <div class="flex flex-col items-center justify-center gap-2">
        <p>Copyright © {yearCopyright} Asociación de Airsoft del Atlántico. Todos los derechos reservados.</p>
        <p>Nuestras Redes Sociales:</p>
        <div class="flex gap-4">
            <a href="https://www.instagram.com/asoairatlan/" target="_blank" rel="noopener noreferrer">
                <img
                    src="/images/logoInstragram.png"
                    class="w-10 object-contain transition-all duration-700 hover:scale-110"
                    alt="Instagram de la Asociación de Airsoft del Atlántico"
                />
            </a>
            <a href="https://wa.me/34674957386" target="_blank" rel="noopener noreferrer">
                <img
                    src="/images/logoWhatsapp.png"
                    class="w-10 object-contain transition-all duration-700 hover:scale-110"
                    alt="WhatsApp de la Asociación de Airsoft del Atlántico"
                />
            </a>
        </div>
        <p class="mt-2 text-xs text-gray-400">
            Web desarrollada por <a
                href="https://www.javierhpdev.com/"
                target="_blank"
                rel="noopener noreferrer"
                class="underline text-[#00ACC9] "
            >
                JavierHP
            </a>
        </p>
    </div>
</footer>
