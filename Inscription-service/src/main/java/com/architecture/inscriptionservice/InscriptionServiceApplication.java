package com.architecture.inscriptionservice;

import com.architecture.inscriptionservice.entities.Inscription;
import com.architecture.inscriptionservice.entities.StatutInscription;
import com.architecture.inscriptionservice.feign.CoursClient;
import com.architecture.inscriptionservice.repositories.InscriptionRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;
import org.springframework.cloud.openfeign.EnableFeignClients;
import org.springframework.context.annotation.Bean;

import java.time.LocalDateTime;
import java.util.Random;


@EnableFeignClients
@EnableDiscoveryClient
@SpringBootApplication
public class InscriptionServiceApplication {

    public static void main(String[] args) {
        SpringApplication.run(InscriptionServiceApplication.class, args);
    }
//    @Bean
//    CommandLineRunner commandLineRunner(InscriptionRepository inscriptionRepository,
//                                        CoursClient coursClient) {
//        return args -> {
//            try {
//                // Récupérer tous les cours depuis cours-service
//                // Note: Vous devrez ajouter cette méthode dans CoursClient
//                // Pour l'exemple, on utilise des IDs de cours fixes
//
//                Random random = new Random();
//                Long[] etudiantIds = {1900L, 2900L, 3900L, 4900L, 5900L}; // IDs des étudiants
//                Long[] coursIds = {01L, 02L, 03L, 04L}; // IDs des cours
//
//                // Créer des inscriptions aléatoires
//                for (Long etudiantId : etudiantIds) {
//                    // Chaque étudiant s'inscrit à 1-3 cours aléatoires
//                    int nombreCours = 1 + random.nextInt(3);
//
//                    for (int i = 0; i < nombreCours; i++) {
//                        Long coursId = coursIds[random.nextInt(coursIds.length)];
//
//                        // Vérifier si l'inscription existe déjà
//                        boolean existe = inscriptionRepository
//                                .findByEtudiantIdAndCoursId(etudiantId, coursId)
//                                .isPresent();
//
//                        if (!existe) {
//                            Inscription inscription = Inscription.builder()
//                                    .etudiantId(etudiantId)
//                                    .coursId(coursId)
//                                    .dateInscription(LocalDateTime.now().minusDays(random.nextInt(30)))
//                                    .statut(StatutInscription.ACTIVE)
//                                    .progression(random.nextDouble() * 100)
//                                    .build();
//
//                            // Si progression >= 100, marquer comme terminé
//                            if (inscription.getProgression() >= 100) {
//                                inscription.setStatut(StatutInscription.TERMINEE);
//                                inscription.setDateCompletionCours(LocalDateTime.now());
//                                inscription.setNote(10.0 + random.nextDouble() * 10); // Note entre 10 et 20
//                            }
//
//                            inscriptionRepository.save(inscription);
//                        }
//                    }
//                }
//
//                long totalInscriptions = inscriptionRepository.count();
//                System.out.println("✅ " + totalInscriptions + " inscriptions créées avec succès !");
//
//            } catch (Exception e) {
//                System.err.println("⚠️ Erreur lors de la création des inscriptions: " + e.getMessage());
//                System.err.println("Assurez-vous que cours-service est démarré !");
//            }
//        };
//    }
}

